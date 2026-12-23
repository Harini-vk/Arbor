
import { useMemo, useEffect, useRef, useState } from "react";

import {
  ReactFlow,
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
  type ReactFlowInstance,
} from "@xyflow/react";

import { TreeDeciduous, Maximize, Minimize } from "lucide-react";

import "@xyflow/react/dist/style.css";

import TreeNode from "./TreeNode";

import { treeLayout, type VisualNode } from "../utils/treeLayout";

import type {
  TreeNode as TreeNodeType,
} from "../types/tree";

import type {
  NodeStatus,
} from "../utils/animationUtils";

interface TreeCanvasProps {
  tree: TreeNodeType | null;

  activeNodeId?: number | null;

  nodeStatuses?: Record<number, NodeStatus>;
}

const nodeTypes = {
  treeNode: TreeNode,
};

const minimapColors: Record<NodeStatus, string> = {
  normal: "#10b981",
  comparing: "#fbbf24",
  visited: "#60a5fa",
  found: "#4ade80",
  inserted: "#86efac",
  deleting: "#f87171",
  replacing: "#c084fc",
};

const EMPTY_STATUSES: Record<number, NodeStatus> = {};

export default function TreeCanvas({
  tree,
  activeNodeId = null,
  nodeStatuses = EMPTY_STATUSES,
}: TreeCanvasProps) {

  const layout = useMemo(
    () =>
      treeLayout(
        tree,
        nodeStatuses,
        activeNodeId
      ),
    [tree, nodeStatuses, activeNodeId]
  );

  const container = useRef<HTMLDivElement>(null);
  const [flow, setFlow] = useState<ReactFlowInstance<VisualNode> | null>(null);
  const [fullscreen, setFullscreen] = useState(false);
  const [displayNodes, setDisplayNodes] = useState(layout.nodes);
  const currentNodes = useRef(layout.nodes);
  const geometry = JSON.stringify(layout.nodes.map(({ id, position }) => ({ id, position })));
  const fitted = useRef(false);

  // Update React Flow positions each frame so edges follow their nodes.
  useEffect(() => {
    const previous = new Map(currentNodes.current.map(node => [node.id, node]));
    const targetIds = new Set(layout.nodes.map(node => node.id));
    const leaving = currentNodes.current.filter(node => !targetIds.has(node.id));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const start = performance.now();
    const update = (now: number) => {
      const t = reduced ? 1 : Math.min(1, (now - start) / 320);
      const eased = 1 - Math.pow(1 - t, 3);
      const next = layout.nodes.map(node => {
        const old = previous.get(node.id);
        const from = old?.position ?? node.position;
        return { ...node, position: { x: from.x + (node.position.x - from.x) * eased, y: from.y + (node.position.y - from.y) * eased }, style: { ...node.style, opacity: old ? Number(old.style?.opacity ?? 1) + (1 - Number(old.style?.opacity ?? 1)) * eased : eased } };
      });
      if (t < 1) next.push(...leaving.map(node => ({ ...node, style: { ...node.style, opacity: Number(node.style?.opacity ?? 1) * (1 - eased) } })));
      currentNodes.current = next;
      setDisplayNodes(next);
      if (t < 1) frame = requestAnimationFrame(update);
    };
    update(start);
    return () => cancelAnimationFrame(frame);
  }, [layout]);

  useEffect(() => {
    const element = container.current;
    if (!element || !flow) return;
    const nodes = JSON.parse(geometry) as Pick<VisualNode, "id" | "position">[];
    if (!nodes.length) { fitted.current = false; return; }
    let frame = 0;
    const fit = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const xs = nodes.map(n => n.position.x), ys = nodes.map(n => n.position.y);
        const x = Math.min(...xs), y = Math.min(...ys);
        const width = Math.max(...xs) - x + 72, height = Math.max(...ys) - y + 72;
        const w = element.clientWidth, h = element.clientHeight;
        if (w < 100 || h < 100) return;
        const view = flow.getViewport();
        // Preserve the user's camera when the new tree still fits.
        if (fitted.current && x * view.zoom + view.x >= 24 && y * view.zoom + view.y >= 24 && (x + width) * view.zoom + view.x <= w - 24 && (y + height) * view.zoom + view.y <= h - 24) return;
        const zoom = Math.max(0.01, Math.min(1, (w - 64) / width, (h - 64) / height));
        const duration = fitted.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 350 : 0;
        fitted.current = true;
        void flow.setViewport({ x: (w - width * zoom) / 2 - x * zoom, y: (h - height * zoom) / 2 - y * zoom, zoom }, { duration });
      });
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(element);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [flow, geometry]);

  useEffect(() => {
    const sync = () => setFullscreen(document.fullscreenElement === container.current);
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, []);

  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement === container.current) await document.exitFullscreen();
      else await container.current?.requestFullscreen();
    } catch { window.alert("Fullscreen is unavailable in this browser."); }
  }

  return (
    <div ref={container} className="arbor-canvas dark relative w-full h-full bg-[#0b1019]">
      <button type="button" onClick={toggleFullscreen} title={fullscreen ? "Exit fullscreen" : "Fullscreen"} aria-label={fullscreen ? "Exit fullscreen" : "Fullscreen"} className="absolute right-3 top-3 z-10 rounded-lg border border-slate-700 bg-slate-900 p-2 text-slate-300 hover:text-white">
        {fullscreen ? <Minimize size={18} /> : <Maximize size={18} />}
      </button>

      <ReactFlow
        nodes={displayNodes}
        edges={layout.edges.filter(edge => displayNodes.some(node => node.id === edge.source) && displayNodes.some(node => node.id === edge.target))}
        nodeTypes={nodeTypes}
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable={false}
        minZoom={0.01}
        maxZoom={2}
        onInit={setFlow}
      >

        <Background
          variant={BackgroundVariant.Dots}
          gap={20}
          size={1}
          color="#253044"
        />

        <Controls
          showInteractive={false}
        />

        {layout.nodes.length > 8 && (
          <MiniMap
            pannable
            zoomable
            nodeColor={(node) => {
              const status =
                node.data.status as NodeStatus;

              return (
                minimapColors[status] ??
                minimapColors.normal
              );
            }}
            nodeStrokeWidth={2}
            className="arbor-minimap"
            maskColor="rgba(2, 6, 23, 0.65)"
            style={{
              backgroundColor: "#0f172a",
            }}
          />
        )}

      </ReactFlow>

      {/* Empty tree message */}
      {!tree && displayNodes.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">

          <div className="text-center space-y-3">

            <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-500/5 border border-emerald-500/10 flex items-center justify-center">

              <TreeDeciduous
                size={32}
                className="text-emerald-500/50"
              />

            </div>

            <h3 className="text-lg font-semibold text-slate-300">
              Your tree is empty
            </h3>

            <p className="text-sm text-slate-500">
              Insert a value to start growing your tree.
            </p>

          </div>

        </div>
      )}

    </div>
  );
}

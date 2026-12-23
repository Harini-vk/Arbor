
import type { Node, Edge } from "@xyflow/react";

import type { TreeNode } from "../types/tree";
import type { NodeStatus } from "./animationUtils";

export type TreeNodeData = {
  value: number;
  highlighted: boolean;
  status: NodeStatus;
};

export type VisualNode = Node<
  TreeNodeData,
  "treeNode"
>;

const HORIZONTAL_SPACING = 92;
const VERTICAL_SPACING = 110;

export function treeLayout(
  root: TreeNode | null,
  nodeStatuses: Record<number, NodeStatus> = {},
  activeNodeId: number | null = null
) {
  const nodes: VisualNode[] = [];
  const edges: Edge[] = [];

  let xIndex = 0;

  function visit(
    node: TreeNode | null,
    depth: number,
    parentId?: number,
    side?: "left" | "right"
  ) {
    if (!node) return;

    // Visit left subtree.
    visit(
      node.left,
      depth + 1,
      node.id,
      "left"
    );

    const id = String(node.id);

    const x = xIndex * HORIZONTAL_SPACING;
    const y = depth * VERTICAL_SPACING;

    xIndex++;

    const status =
      nodeStatuses[node.id] ?? "normal";

    nodes.push({
      id,
      type: "treeNode",

      position: {
        x,
        y,
      },

      data: {
        value: node.value,
        highlighted: node.id === activeNodeId,
        status,
      },

      draggable: false,
    });

    // Create the parent-child edge.
    if (parentId !== undefined) {
      const parentStatus =
        nodeStatuses[parentId] ?? "normal";

      const isActiveEdge =
        node.id === activeNodeId &&
        parentStatus !== "normal";

      edges.push({
        id: `${parentId}-${id}`,
        source: String(parentId),
        target: id,

        type: "straight",

        label:
          side === "left" ? "L" : "R",

        style: {
          stroke: isActiveEdge
            ? "#fbbf24"
            : "#64748b",

          strokeWidth: isActiveEdge ? 3 : 2.5,
        },

        labelStyle: {
          fill: isActiveEdge
            ? "#fbbf24"
            : "#94a3b8",

          fontSize: 14,
        },

        labelShowBg: false,
      });
    }

    // Visit right subtree.
    visit(
      node.right,
      depth + 1,
      node.id,
      "right"
    );
  }

  visit(root, 0);

  // Anchor the root so inserting on the left does not shift the entire tree.
  const rootX = nodes.find(node => node.id === String(root?.id))?.position.x ?? 0;
  for (const node of nodes) node.position.x -= rootX;

  return {
    nodes,
    edges,
  };
}

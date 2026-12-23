
import {
  Handle,
  Position,
  type NodeProps,
} from "@xyflow/react";

import type { VisualNode } from "../utils/treeLayout";
import type { NodeStatus } from "../utils/animationUtils";

const statusStyles: Record<NodeStatus, string> = {
  normal:
    "bg-emerald-950 border-emerald-500 text-emerald-100",

  comparing:
    "bg-amber-950 border-amber-400 text-amber-300 shadow-[0_0_24px_#f59e0b55]",

  visited:
    "bg-blue-950 border-blue-400 text-blue-300",

  found:
    "bg-green-900 border-green-400 text-green-200 shadow-[0_0_25px_#22c55e66]",

  inserted:
    "bg-green-900 border-green-300 text-green-100 shadow-[0_0_25px_#4ade8066]",

  deleting:
    "bg-red-950 border-red-400 text-red-300 shadow-[0_0_25px_#ef444466]",

  replacing:
    "bg-purple-950 border-purple-400 text-purple-300 shadow-[0_0_25px_#a855f766]",
};

export default function TreeNode({
  data,
}: NodeProps<VisualNode>) {

  const status =
    data.status && data.status !== "normal"
      ? data.status
      : data.highlighted
      ? "comparing"
      : "normal";

  const activeStyle = data.highlighted
    ? "scale-110"
    : "scale-100";

  const valueText = String(data.value);

  const fontSize =
    valueText.length > 7
      ? "text-[9px]"
      : valueText.length > 4
      ? "text-xs"
      : "text-xl";

  return (
    <div
      title={`Value: ${data.value} | Status: ${status}`}
      className={`
        relative
        w-[72px] h-[72px]
        rounded-full
        flex items-center justify-center
        border-2
        font-mono font-semibold
        arbor-tree-node transition-all duration-300
        ${statusStyles[status]}
        ${activeStyle}
      `}
    >

      {/* Incoming edge */}
      <Handle
        type="target"
        position={Position.Top}
        className="opacity-0!"
        isConnectable={false}
      />

      {/* Active node ring */}
      {data.highlighted && (
        <span
          className="absolute -inset-2 rounded-full border border-current opacity-25 animate-pulse pointer-events-none"
        />
      )}

      {/* Node value */}
      <span className={fontSize}>
        {data.value}
      </span>

      {/* Outgoing edge */}
      <Handle
        type="source"
        position={Position.Bottom}
        className="opacity-0!"
        isConnectable={false}
      />

    </div>
  );
}

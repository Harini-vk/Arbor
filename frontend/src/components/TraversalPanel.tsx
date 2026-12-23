
import { useState } from "react";
import { Copy, Route, Check } from "lucide-react";

import type { TraversalOrder } from "../types/tree";

interface TraversalPanelProps {
  order: TraversalOrder;
  result: number[];
  loading?: boolean;
  error?: string | null;
}

const traversalInfo = {
  inorder: {
    title: "Inorder",
    rule: "Left → Root → Right",
    description: "Returns BST values in ascending order, including duplicates.",
  },
  preorder: {
    title: "Preorder",
    rule: "Root → Left → Right",
    description: "Visits the parent before its children.",
  },
  postorder: {
    title: "Postorder",
    rule: "Left → Right → Root",
    description: "Visits both subtrees before their parent.",
  },
  bfs: {
    title: "Breadth-first",
    rule: "Level by Level",
    description: "Visits nodes level by level using a queue.",
  },
};

export default function TraversalPanel({
  order,
  result,
  loading = false,
  error = null,
}: TraversalPanelProps) {

  const [copyState, setCopyState] = useState<{
    result: number[];
    order: TraversalOrder;
    status: "copied" | "error";
  } | null>(null);

  const copyStatus = !loading && copyState?.result === result && copyState.order === order
    ? copyState.status : "idle";

  const info = traversalInfo[order];

  async function copyResult() {
    try {
      await navigator.clipboard.writeText(
        result.join(", ")
      );

      setCopyState({ result, order, status: "copied" });
    } catch {
      setCopyState({ result, order, status: "error" });
    }
  }

  return (
    <div className="bg-emerald-500/5 border-t border-slate-800 px-4 py-2 space-y-1">

      {/* Traversal heading */}
      <div className="flex items-center justify-between gap-3">

        <div className="flex shrink-0 items-center gap-2">

          <Route
            size={18}
            className="text-emerald-400"
          />

          <h3 className="text-sm font-semibold text-emerald-400">
            {info.title} Traversal
          </h3>

        </div>

        <button
          onClick={copyResult}
          disabled={loading || !!error || result.length === 0}
          className="flex items-center gap-2 text-xs text-slate-400 hover:text-white disabled:opacity-40"
        >

          {copyStatus === "copied" ? (
            <Check size={14} />
          ) : (
            <Copy size={14} />
          )}

          {copyStatus === "copied"
            ? "Copied!"
            : copyStatus === "error"
            ? "Try again"
            : "Copy Result"}

        </button>

      </div>

      {/* Traversal rule */}
      <p className="text-sm font-mono text-slate-300">
        {info.rule}
      </p>

      <p className="text-xs text-slate-400 truncate">
        {info.description}
      </p>

      {/* Traversal sequence */}
      <div className="flex items-center gap-2 h-12 overflow-x-auto whitespace-nowrap">

        {loading ? (
          <p className="text-sm text-amber-400">Calculating traversal...</p>
        ) : error ? (
          <p className="text-sm text-red-400">{error}</p>
        ) : result.length === 0 ? (
          <p className="text-sm text-slate-400">
            The tree is empty.
          </p>
        ) : null}

        {!loading && !error && result.map((value, index) => (
          <span
            key={index}
            className="flex shrink-0 items-center gap-2"
          >

            <span className="px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 font-mono text-sm">
              {value}
            </span>

            {index < result.length - 1 && (
              <span className="text-slate-600">
                →
              </span>
            )}

          </span>
        ))}

      </div>

      <p className="text-xs text-slate-400">
        {loading ? "Processing..." : error ? "Traversal failed" : `${result.length} nodes visited`}
      </p>

    </div>
  );
}

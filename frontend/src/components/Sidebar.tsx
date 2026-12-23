
import {
  Plus,
  Search,
  Trash2,
  Play,
  RotateCcw,
} from "lucide-react";

import type { TraversalOrder } from "../types/tree";

interface SidebarProps {
  value: string;
  onValueChange: (value: string) => void;

  loading: boolean;
  validInput: boolean;
  hasTree: boolean;

  selectedTraversal: TraversalOrder | null;

  onInsert: () => void;
  onSearch: () => void;
  onDelete: () => void;
  onClear: () => void;
  onTraverse: (order: TraversalOrder) => void;
}

const traversals: {
  order: TraversalOrder;
  label: string;
  rule: string;
}[] = [
  {
    order: "inorder",
    label: "Inorder",
    rule: "Left → Root → Right",
  },
  {
    order: "preorder",
    label: "Preorder",
    rule: "Root → Left → Right",
  },
  {
    order: "postorder",
    label: "Postorder",
    rule: "Left → Right → Root",
  },
  {
    order: "bfs",
    label: "Breadth-first",
    rule: "Level by level",
  },
];

export default function Sidebar({
  value,
  onValueChange,
  loading,
  validInput,
  hasTree,
  selectedTraversal,
  onInsert,
  onSearch,
  onDelete,
  onClear,
  onTraverse,
}: SidebarProps) {

  const buttonStyle =
    "flex items-center justify-center gap-2 " +
    "rounded-lg px-3 py-2 text-sm font-medium " +
    "transition-colors disabled:opacity-40 " +
    "disabled:cursor-not-allowed";

  function confirmClear() {
    const confirmed = window.confirm(
      "Are you sure you want to clear the entire tree? All nodes will be removed."
    );

    if (confirmed) {
      onClear();
    }
  }

  return (
    <aside className="bg-slate-900 border border-slate-800 rounded-xl p-3 space-y-1.5">

      {/* Node operations */}
      <div>

        <h2 className="text-xs font-semibold tracking-widest text-slate-400 mb-2">
          NODE OPERATIONS
        </h2>

        <input
          type="number"
          step="1"
          value={value}
          aria-label="Node value"
          onChange={(e) => onValueChange(e.target.value)}
          onKeyDown={(e) => {
            if (
              e.key === "Enter" &&
              validInput &&
              !loading
            ) {
              onInsert();
            }
          }}
          placeholder="Enter a value"
          className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 outline-none focus:border-emerald-500"
        />

        <div className="grid grid-cols-2 gap-2 mt-2">

          <button
            disabled={loading || !validInput}
            onClick={onInsert}
            className={`${buttonStyle} bg-emerald-600 hover:bg-emerald-500`}
          >
            <Plus size={16} />
            Insert
          </button>

          <button
            disabled={loading || !validInput || !hasTree}
            onClick={onSearch}
            className={`${buttonStyle} bg-slate-800 hover:bg-slate-700 border border-slate-600`}
          >
            <Search size={16} />
            Search
          </button>

          <button
            disabled={loading || !validInput || !hasTree}
            onClick={onDelete}
            className={`${buttonStyle} col-span-2 border border-red-500/40 text-red-300 hover:bg-red-500/10`}
          >
            <Trash2 size={16} />
            Delete Node
          </button>

        </div>

        <p className="text-xs text-slate-400 mt-2">
          Enter an integer or press Enter to insert.
        </p>

      </div>

      {/* Traversals */}
      <div className="border-t border-slate-800 pt-2">

        <h2 className="text-xs font-semibold tracking-widest text-slate-400 mb-2">
          TRAVERSALS
        </h2>

        <div className="space-y-1.5">

          {traversals.map(({ order, label, rule }) => (
            <button
              key={order}
              disabled={loading || !hasTree}
              onClick={() => onTraverse(order)}
              title={rule}
              className={`w-full flex items-center gap-3 rounded-lg px-3 py-2 text-left transition-colors border disabled:opacity-40 disabled:cursor-not-allowed ${
                selectedTraversal === order
                  ? "bg-emerald-500/10 border-emerald-500/40"
                  : "bg-slate-800 border-transparent hover:bg-slate-700"
              }`}
            >

              <Play
                size={15}
                className="text-emerald-400 shrink-0"
              />

              <div>
                <p className="text-sm font-medium">
                  {label}
                </p>

                
              </div>

            </button>
          ))}

        </div>

      </div>

      {/* Tree management */}
      <div className="border-t border-slate-800 pt-2">

        <h2 className="text-xs font-semibold tracking-widest text-slate-400 mb-3">
          TREE MANAGEMENT
        </h2>

        <button
          disabled={loading || !hasTree}
          onClick={confirmClear}
          className="w-full flex items-center justify-center gap-2 rounded-lg p-2 text-sm border border-red-500/30 text-red-400 bg-red-500/5 hover:bg-red-500/15 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <RotateCcw size={16} />
          Clear Tree
        </button>

        

      </div>

    </aside>
  );
}

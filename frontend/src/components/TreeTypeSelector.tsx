import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import type { TreeType } from "../types/tree";

export default function TreeTypeSelector({ value }: { value: TreeType }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); trigger.current?.focus(); }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  return (
    <div ref={root} className="relative">
      <button ref={trigger} type="button" aria-expanded={open} aria-controls="tree-type-options" aria-label="Select tree type" onClick={() => setOpen(v => !v)} className="flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-400">
        <span className="hidden sm:inline">{value === "bst" ? "Binary Search Tree" : "Binary Tree"}</span>
        <span className="sm:hidden">{value === "bst" ? "BST" : "BT"}</span>
        <ChevronDown size={14} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div id="tree-type-options" className="absolute right-0 top-full z-40 mt-2 w-64 rounded-xl border border-slate-700 bg-slate-900 p-2 shadow-xl">
        <button type="button" onClick={() => { setOpen(false); trigger.current?.focus(); }} className="flex w-full items-center justify-between rounded-lg bg-emerald-500/10 p-3 text-left text-sm text-emerald-400">Binary Search Tree <Check size={16} /></button>
        <button type="button" disabled className="mt-1 flex w-full cursor-not-allowed items-center justify-between rounded-lg p-3 text-left text-sm text-slate-400">Binary Tree <span className="rounded bg-slate-800 px-2 py-1 text-[10px]">Upcoming</span></button>
      </div>}
    </div>
  );
}

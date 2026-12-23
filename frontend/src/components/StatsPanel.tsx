import {
  Hash,
  Layers,
  Leaf,
  ArrowDown,
  ArrowUp,
  Sigma,
} from "lucide-react";

import type { TreeStats } from "../types/tree";

interface StatsPanelProps {
  stats: TreeStats | null;
}

export default function StatsPanel({
  stats,
}: StatsPanelProps) {
  const items = [
    {
      label: "Total Nodes",
      value: stats?.count ?? 0,
      icon: Hash,
    },
    {
      label: "Height",
      value: stats?.height ?? -1,
      icon: Layers,
    },
    {
      label: "Leaf Nodes",
      value: stats?.leaves ?? 0,
      icon: Leaf,
    },
    {
      label: "Minimum",
      value: stats?.minimum ?? "—",
      icon: ArrowDown,
    },
    {
      label: "Maximum",
      value: stats?.maximum ?? "—",
      icon: ArrowUp,
    },
    {
      label: "Sum",
      value: stats?.sum ?? 0,
      icon: Sigma,
    },
  ];

  return (
    <div className="grid grid-cols-2
                    md:grid-cols-3 lg:grid-cols-6
                    gap-px bg-slate-800 border border-slate-800 rounded-lg overflow-hidden shrink-0">

      {items.map((item) => (
        <div
          key={item.label}
          className="bg-slate-900 px-3 py-2 flex items-center justify-between gap-2"
        >
          <div className="flex items-center gap-2
                          text-slate-300 text-sm">
            <item.icon
              size={15}
              className="text-emerald-400"
            />
            {item.label}
          </div>

          <div className="text-lg break-all font-semibold
                          text-white font-mono">
            {item.value}
          </div>
        </div>
      ))}

    </div>
  );
}
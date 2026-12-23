
import {
  BookOpen,
  ChevronDown,
  Info,
} from "lucide-react";

const complexities = [
  ["Search", "O(log n)", "O(n)"],
  ["Insertion", "O(log n)", "O(n)"],
  ["Deletion", "O(log n)", "O(n)"],
  ["Traversal", "O(n)", "O(n)"],
];

export default function TreeInfo() {
  return (
    <details open className="group bg-slate-900 border border-slate-800 rounded-xl">

      {/* Collapsible heading */}
      <summary className="flex items-center gap-3 px-3 py-2 cursor-pointer list-none [&::-webkit-details-marker]:hidden">

        <BookOpen
          size={18}
          className="text-emerald-400 shrink-0"
        />

        <div className="flex-1">

          <h2 className="font-semibold text-sm">
            What is a Binary Search Tree?
          </h2>

          <p className="text-xs text-slate-400 mt-1">
            Learn the structure, rules and time complexity
          </p>

        </div>

        <ChevronDown
          size={18}
          className="text-slate-400 transition-transform group-open:rotate-180"
        />

      </summary>

      <div className="border-t border-slate-800 p-5 space-y-6">

        {/* Introduction */}
        <div>

          <h3 className="text-lg font-semibold text-emerald-400 mb-2">
            Binary Search Tree (BST)
          </h3>

          <p className="text-sm text-slate-300 leading-relaxed">
            A Binary Search Tree is a hierarchical data
            structure in which each node has at most two
            children. Values are organized according to
            specific ordering rules, allowing efficient
            searching, insertion and deletion when the
            tree is reasonably balanced.
          </p>

        </div>

        {/* Diagram and rules */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">

            <svg
              viewBox="0 0 320 180"
              className="w-full max-w-xs mx-auto"
              role="img"
              aria-label="Binary search tree with root 10, left child 5 and right child 15"
            >

              <line
                x1="160"
                y1="40"
                x2="75"
                y2="130"
                stroke="#64748b"
                strokeWidth="2"
              />

              <line
                x1="160"
                y1="40"
                x2="245"
                y2="130"
                stroke="#64748b"
                strokeWidth="2"
              />

              {[
                { x: 160, y: 40, value: 10 },
                { x: 75, y: 130, value: 5 },
                { x: 245, y: 130, value: 15 },
              ].map((node) => (
                <g key={node.value}>

                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="24"
                    fill="#022c22"
                    stroke="#10b981"
                    strokeWidth="2"
                  />

                  <text
                    x={node.x}
                    y={node.y + 5}
                    textAnchor="middle"
                    fill="#6ee7b7"
                    fontSize="16"
                    fontWeight="600"
                  >
                    {node.value}
                  </text>

                </g>
              ))}

              <text
                x="160"
                y="10"
                textAnchor="middle"
                fill="#94a3b8"
                fontSize="11"
              >
                Root
              </text>

              <text
                x="65"
                y="75"
                textAnchor="middle"
                fill="#94a3b8"
                fontSize="11"
              >
                Smaller
              </text>

              <text
                x="260"
                y="75"
                textAnchor="middle"
                fill="#94a3b8"
                fontSize="11"
              >
                Greater or equal
              </text>

              <text
                x="75"
                y="170"
                textAnchor="middle"
                fill="#64748b"
                fontSize="11"
              >
                Left Child
              </text>

              <text
                x="245"
                y="170"
                textAnchor="middle"
                fill="#64748b"
                fontSize="11"
              >
                Right Child
              </text>

            </svg>

          </div>

          <div className="space-y-3">

            <h3 className="font-semibold text-emerald-400">
              BST Rules
            </h3>

            <ul className="space-y-3 text-sm text-slate-300 list-disc pl-5 leading-relaxed">

              <li>
                Each node has at most two children.
              </li>

              <li>
                All values in the left subtree must be
                smaller than the current node.
              </li>

              <li>
                All values in the right subtree must be
                greater than or equal to the current
                node in our implementation.
              </li>

              <li>
                Every subtree must also follow the
                Binary Search Tree property.
              </li>

              <li>
                Inorder traversal returns values in
                non-decreasing order.
              </li>

            </ul>

          </div>

        </div>

        {/* Complexity table */}
        <div>

          <h3 className="font-semibold text-emerald-400 mb-3">
            Time Complexity
          </h3>

          <div className="overflow-x-auto border border-slate-800 rounded-lg">

            <table className="w-full text-sm text-left text-slate-300">

              <thead className="bg-slate-950 text-slate-400">

                <tr>
                  <th className="p-3">Operation</th>
                  <th className="p-3">Balanced Tree</th>
                  <th className="p-3">Worst Case</th>
                </tr>

              </thead>

              <tbody>

                {complexities.map(
                  ([operation, balanced, worst]) => (
                    <tr
                      key={operation}
                      className="border-t border-slate-800"
                    >

                      <td className="p-3">
                        {operation}
                      </td>

                      <td className="p-3 font-mono text-emerald-400">
                        {balanced}
                      </td>

                      <td className="p-3 font-mono text-amber-400">
                        {worst}
                      </td>

                    </tr>
                  )
                )}

              </tbody>

            </table>

          </div>

          <p className="text-xs text-slate-400 mt-2">
            Search, insertion and deletion take O(h + 1)
            time, where h is the height in edges.
          </p>

        </div>

        {/* Additional information */}
        <div className="flex items-start gap-3 bg-blue-500/5 border border-blue-500/20 rounded-lg p-4">

          <Info
            size={20}
            className="text-blue-400 shrink-0"
          />

          <div>

            <h4 className="text-sm font-semibold text-blue-400 mb-1">
              Did you know?
            </h4>

            <p className="text-xs text-slate-400 leading-relaxed">
              A standard BST is not automatically balanced.
              Inserting sorted values can create a skewed
              tree that behaves like a linked list.
              Self-balancing trees such as AVL trees
              help solve this problem.
            </p>

          </div>

        </div>

      </div>

    </details>
  );
}

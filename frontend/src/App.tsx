
import { useState } from "react";
import { TreeDeciduous, BookOpen } from "lucide-react";

import { useTree } from "./hooks/useTree";

import TreeTypeSelector from "./components/TreeTypeSelector";
import TreeCanvas from "./components/TreeCanvas";
import StatsPanel from "./components/StatsPanel";
import Sidebar from "./components/Sidebar";
import TreeInfo from "./components/TreeInfo";
import TraversalPanel from "./components/TraversalPanel";

import type { TreeEvent, TraversalOrder, TreeType } from "./types/tree";

function describeEvent(event: TreeEvent) {
  const v = event.value ?? "node";
  switch (event.type) {
    case "compare": return event.target === undefined ? `Compare with ${v}.` : `Compare ${event.target} with ${v}.`;
    case "move_left": return `Move to the left child of ${v}.`;
    case "move_right": return `Move to the right child of ${v}.`;
    case "insert": return `Insert ${v}${event.side ? ` as a ${event.side} child` : ""}.`;
    case "found": return `Found ${v}.`;
    case "not_found": return `Value ${event.target ?? event.value ?? ""} not found.`;
    case "visit": return `Visit ${v}.`;
    case "delete": return `Delete ${v}.`;
    case "replace": return `Replace ${v}${event.new_value === undefined ? "" : ` with ${event.new_value}`}.`;
    case "clear": return "Clear the tree.";
  }
}

function App() {
  const [treeType] = useState<TreeType>("bst");
  const [learn, setLearn] = useState(false);
  const [value, setValue] = useState("");

  const [selectedTraversal, setSelectedTraversal] =
    useState<TraversalOrder | null>(null);

  const {
    tree,
    stats,
    events,
    result,
    loading,
    error,
    insert,
    search,
    remove,
    traverse,
    clear,
  } = useTree();

  const validInput =
    value.trim() !== "" &&
    Number.isSafeInteger(Number(value));

  const lastEvent = events[events.length - 1];

  const activeNodeId =
    lastEvent?.type === "found"
      ? lastEvent.node_id
      : null;

  async function handleInsert() {
    if (!validInput || loading) return;
    setSelectedTraversal(null);
    await insert(Number(value));
  }

  async function handleSearch() {
    if (!validInput || loading) return;
    setSelectedTraversal(null);
    await search(Number(value));
  }

  async function handleDelete() {
    if (!validInput || loading) return;
    setSelectedTraversal(null);
    await remove(Number(value));
  }

  async function handleClear() {
    if (loading) return;
    setSelectedTraversal(null);
    await clear();
    setValue("");
  }

  async function handleTraversal(order: TraversalOrder) {
    if (loading) return;
    setSelectedTraversal(order);
    await traverse(order);
  }

  return (
    <div className="arbor-shell bg-slate-950 text-slate-100">

      {/* Header */}
      <header className="border-b border-slate-800 px-4 py-2 flex shrink-0 items-center justify-between">

        <div className="flex items-center gap-3">
          <TreeDeciduous
            size={32}
            className="text-emerald-400"
          />

          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              arbor
              <span className="text-emerald-400">.</span>
            </h1>

            <p className="text-xs text-slate-400">
              Interactive Tree Playground
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3"><button onClick={() => setLearn(true)} className="flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-sm"><BookOpen size={16}/> Learn</button><TreeTypeSelector value={treeType} /></div>

      </header>

      <main className="arbor-main p-3 gap-3">

        {/* Educational section */}
        {learn && <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4" onClick={() => setLearn(false)}><section role="dialog" aria-modal="true" aria-label="Learn about BST" className="w-full max-w-3xl max-h-[85dvh] overflow-auto bg-slate-900 rounded-xl p-3" onClick={e => e.stopPropagation()} onKeyDown={e => { if (e.key === "Escape") setLearn(false); }}><div className="flex justify-end mb-2"><button autoFocus onClick={() => setLearn(false)} className="rounded border border-slate-600 px-3 py-1">Close</button></div><TreeInfo /></section></div>}

        {/* Statistics */}
        <StatsPanel stats={stats} />

        <div className="arbor-workspace gap-3">

          {/* Sidebar */}
          <div className="arbor-sidebar"><Sidebar
            value={value}
            onValueChange={setValue}
            loading={loading}
            validInput={validInput}
            hasTree={tree !== null}
            selectedTraversal={selectedTraversal}
            onInsert={handleInsert}
            onSearch={handleSearch}
            onDelete={handleDelete}
            onClear={handleClear}
            onTraverse={handleTraversal}
          /></div>

          {/* Visualization */}
          <section className="arbor-visual min-w-0 bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">

            <div className="px-4 h-11 border-b border-slate-800 flex items-center justify-between gap-3">

              <h2 className="text-sm font-semibold tracking-wide text-slate-400">
                Tree workspace
              </h2>

              <div className="flex min-w-0 items-center gap-3 text-xs">
                <span role="status" title={error ?? undefined} className={`truncate ${error || lastEvent?.type === "not_found" ? "text-red-400" : loading ? "text-amber-400" : "text-emerald-400"}`}>
                  {loading && !selectedTraversal ? "Processing…" : error && !selectedTraversal ? error : !loading && !error && lastEvent?.type === "found" ? `Value ${lastEvent.value} found.` : !loading && !error && lastEvent?.type === "not_found" ? `Value ${lastEvent.target ?? ""} not found.` : ""}
                </span>
                <span className="shrink-0 text-slate-400">{stats?.count ?? 0} nodes</span>
              </div>

            </div>

            {/* Graphical tree */}
            <div className="arbor-graph">
              <TreeCanvas
                tree={tree}
                activeNodeId={activeNodeId}
              />
            </div>

            {/* Keep the traversal panel mounted between requests. */}
            <div className="arbor-results">{selectedTraversal ? (
              <TraversalPanel
                order={selectedTraversal}
                result={!loading && !error && Array.isArray(result) ? result : []}
                loading={loading}
                error={error}
              />
            ) : <div className="px-4 py-3 text-sm text-slate-400">Traversal results · Select a traversal to see its sequence.</div>}</div>

          </section>

        </div>

        {/* Execution log */}
        <details className="arbor-log bg-slate-900 border border-slate-800 rounded-xl p-3">

          <summary className="flex items-center justify-between cursor-pointer">
            <h2 className="text-sm font-semibold tracking-wide text-slate-400">
              EXECUTION LOG
            </h2>

            <span className="text-xs text-slate-400">
              {events.length} events
            </span>
          </summary>

          <div className="mt-3 max-h-28 overflow-auto space-y-2">

            {events.length === 0 && (
              <p className="text-sm text-slate-400">
                Perform an operation to see its events.
              </p>
            )}

            {events.map((event, index) => (
              <div
                key={index}
                className="flex gap-3 text-sm text-slate-300"
              >
                <span className="text-slate-600">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="text-emerald-400">
                  {describeEvent(event)}
                </span>

                
              </div>
            ))}

          </div>

        </details>

      </main>
    </div>
  );
}

export default App;

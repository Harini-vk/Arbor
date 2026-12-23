import { useState, useEffect, useRef } from "react";
import { treeAPI } from "../services/api";

import type {
  TreeNode,
  TreeStats,
  TreeEvent,
  TreeResponse,
  TraversalOrder,
} from "../types/tree";

export function useTree() {
  const [tree, setTree] = useState<TreeNode | null>(null);

  const [treeBefore, setTreeBefore] =
    useState<TreeNode | null>(null);

  const [stats, setStats] =
    useState<TreeStats | null>(null);

  const [events, setEvents] =
    useState<TreeEvent[]>([]);

  const [result, setResult] =
    useState<TreeResponse["result"]>(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] =
    useState<string | null>(null);

  const busy = useRef(false);

  function applyResponse(response: TreeResponse) {
    setTree(response.tree);
    setTreeBefore(response.tree_before);
    setStats(response.stats);
    setEvents(response.events);
    setResult(response.result);
  }

  async function execute(
    operation: () => Promise<TreeResponse>
  ) {
    if (busy.current) return;

    busy.current = true;
    setLoading(true);
    setError(null);

    try {
      const response = await operation();
      applyResponse(response);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong"
      );
    } finally {
      busy.current = false;
      setLoading(false);
    }
  }

  useEffect(() => {
    void execute(() => treeAPI.getTree());
  }, []);

  const insert = (value: number) =>
    execute(() => treeAPI.insert(value));

  const search = (value: number) =>
    execute(() => treeAPI.search(value));

  const remove = (value: number) =>
    execute(() => treeAPI.delete(value));

  const traverse = (order: TraversalOrder) =>
    execute(() => treeAPI.traverse(order));

  const clear = () =>
    execute(() => treeAPI.clear());

  const refresh = () =>
    execute(() => treeAPI.getTree());

  return {
    tree,
    treeBefore,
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
    refresh,
  };
}
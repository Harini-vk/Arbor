export interface TreeNode {
  id: number;
  value: number;
  left: TreeNode | null;
  right: TreeNode | null;
}

export interface TreeStats {
  count: number;
  sum: number;
  height: number;
  minimum: number | null;
  maximum: number | null;
  leaves: number;
}

export type EventType =
  | "compare"
  | "move_left"
  | "move_right"
  | "insert"
  | "found"
  | "not_found"
  | "visit"
  | "delete"
  | "replace"
  | "clear";

export interface TreeEvent {
  type: EventType;
  node_id?: number | null;
  value?: number | null;
  target?: number;
  parent_id?: number | null;
  side?: "left" | "right" | null;
  replacement_id?: number | null;
  successor_id?: number;
  new_value?: number;
}

export type TraversalOrder =
  | "inorder"
  | "preorder"
  | "postorder"
  | "bfs";

export interface TreeResponse {
  result: boolean | number[] | null;
  events: TreeEvent[];
  tree_before: TreeNode | null;
  tree: TreeNode | null;
  stats: TreeStats;
}

export type TreeType = "bst" | "binary";

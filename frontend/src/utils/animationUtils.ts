
import type { TreeNode } from "../types/tree";

export type NodeStatus =
  | "normal"
  | "comparing"
  | "visited"
  | "found"
  | "inserted"
  | "deleting"
  | "replacing";

export interface AnimationEvent {
  type: string;
  node_id: number | null;
  value: number | null;
  target?: number;
  parent_id?: number | null;
  side?: "left" | "right" | null;
  replacement_id?: number | null;
  successor_id?: number;
  new_value?: number;
}

export interface AnimationFrame {
  tree: TreeNode | null;
  activeNodeId: number | null;
  nodeStatuses: Record<number, NodeStatus>;
  visitedNodeIds: number[];
  traversalValues: number[];
  description: string;
  event: AnimationEvent | null;
}

function cloneTree(
  node: TreeNode | null
): TreeNode | null {
  if (!node) return null;

  return {
    ...node,
    left: cloneTree(node.left),
    right: cloneTree(node.right),
  };
}

function findNode(
  root: TreeNode | null,
  id: number
): TreeNode | null {
  if (!root) return null;

  if (root.id === id) return root;

  return (
    findNode(root.left, id) ??
    findNode(root.right, id)
  );
}

function insertNode(
  root: TreeNode | null,
  event: AnimationEvent
): TreeNode | null {
  if (
    event.node_id === null ||
    event.value === null
  ) {
    return root;
  }

  const newNode: TreeNode = {
    id: event.node_id,
    value: event.value,
    left: null,
    right: null,
  };

  if (event.parent_id == null) {
    return newNode;
  }

  const parent = findNode(root, event.parent_id);

  if (parent) {
    if (event.side === "left") {
      parent.left = newNode;
    } else if (event.side === "right") {
      parent.right = newNode;
    }
  }

  return root;
}

function deleteNode(
  root: TreeNode | null,
  nodeId: number,
  replacementId: number | null
): TreeNode | null {
  if (!root) return null;

  if (root.id === nodeId) {
    if (replacementId === null) {
      return null;
    }

    return findNode(root, replacementId);
  }

  root.left = deleteNode(
    root.left,
    nodeId,
    replacementId
  );

  root.right = deleteNode(
    root.right,
    nodeId,
    replacementId
  );

  return root;
}

export function describeEvent(
  event: AnimationEvent
): string {
  const { type, value, target } = event;

  switch (type) {
    case "compare":
      return target === undefined
        ? `Examining node ${value}.`
        : `Comparing target ${target} with node ${value}.`;

    case "move_left":
      return `Move to the left subtree of ${value}.`;

    case "move_right":
      return `Move to the right subtree of ${value}.`;

    case "found":
      return `Found value ${value} in the tree.`;

    case "not_found":
      return target === undefined
        ? "Reached an empty subtree. Value not found."
        : `Value ${target} was not found in the tree.`;

    case "insert":
      return event.parent_id == null
        ? `Insert ${value} as the root node.`
        : `Insert ${value} as a ${event.side} child.`;

    case "visit":
      return `Visit node ${value}.`;

    case "delete":
      return event.replacement_id == null
        ? `Remove leaf node ${value}.`
        : `Remove node ${value} and promote its child.`;

    case "replace":
      return `Replace ${value} with its inorder successor ${event.new_value}.`;

    default:
      return `Execute ${type.replaceAll("_", " ")}.`;
  }
}

export function buildAnimationFrames(
  treeBefore: TreeNode | null,
  treeAfter: TreeNode | null,
  events: AnimationEvent[],
  isTraversal = false
): AnimationFrame[] {
  let currentTree = cloneTree(treeBefore);

  const visited = new Set<number>();
  const traversalValues: number[] = [];

  const frames: AnimationFrame[] = [
    {
      tree: cloneTree(currentTree),
      activeNodeId: null,
      nodeStatuses: {},
      visitedNodeIds: [],
      traversalValues: [],
      description: "Ready to begin the operation.",
      event: null,
    },
  ];

  for (const event of events) {
    const id = event.node_id;

    const statuses: Record<number, NodeStatus> = {};

    for (const visitedId of visited) {
      statuses[visitedId] = "visited";
    }

    switch (event.type) {
      case "compare":
      case "move_left":
      case "move_right":
        if (id !== null) {
          visited.add(id);
          statuses[id] = "comparing";
        }
        break;

      case "visit":
        if (id !== null) {
          visited.add(id);
          statuses[id] = "visited";
        }

        if (isTraversal && event.value !== null) {
          traversalValues.push(event.value);
        }
        break;

      case "found":
        if (id !== null) {
          visited.add(id);
          statuses[id] = "found";
        }
        break;

      case "insert":
        currentTree = insertNode(
          currentTree,
          event
        );

        if (id !== null) {
          statuses[id] = "inserted";
        }
        break;

      case "delete":
        if (id !== null) {
          statuses[id] = "deleting";
        }
        break;

      case "replace":
        if (id !== null) {
          const node = findNode(currentTree, id);

          if (
            node &&
            event.new_value !== undefined
          ) {
            node.value = event.new_value;
          }

          statuses[id] = "replacing";
        }
        break;
    }

    frames.push({
      tree: cloneTree(currentTree),
      activeNodeId: id,
      nodeStatuses: { ...statuses },
      visitedNodeIds: [...visited],
      traversalValues: [...traversalValues],
      description: describeEvent(event),
      event,
    });

    // Remove the node after displaying
    // its deletion frame.
    if (
      event.type === "delete" &&
      id !== null
    ) {
      currentTree = deleteNode(
        currentTree,
        id,
        event.replacement_id ?? null
      );

      visited.delete(id);
    }
  }

  const finalStatuses: Record<number, NodeStatus> = {};

  for (const id of visited) {
    if (findNode(treeAfter, id)) {
      finalStatuses[id] = "visited";
    }
  }

  const lastEvent = events.at(-1);

  if (
    lastEvent?.node_id != null &&
    findNode(treeAfter, lastEvent.node_id)
  ) {
    if (lastEvent.type === "found") {
      finalStatuses[lastEvent.node_id] = "found";
    }

    if (lastEvent.type === "insert") {
      finalStatuses[lastEvent.node_id] = "inserted";
    }
  }

  frames.push({
    tree: cloneTree(treeAfter),
    activeNodeId: null,
    nodeStatuses: finalStatuses,
    visitedNodeIds: [...visited].filter(
      (id) => findNode(treeAfter, id) !== null
    ),
    traversalValues: [...traversalValues],
    description:
      lastEvent?.type === "not_found"
        ? describeEvent(lastEvent)
        : "Operation completed.",
    event: null,
  });

  return frames;
}

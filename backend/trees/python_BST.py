from collections import deque

def add_event(events, event_type, node=None, **details):
    if events is not None:
        event = {
            "type": event_type,
            "node_id": node.id if node else None,
            "value": node.value if node else None
        }

        event.update(details)
        events.append(event)

class TreeNode:
    _next_id = 1

    def __init__(self, value):
        self.id = TreeNode._next_id
        TreeNode._next_id += 1

        self.left = None
        self.right = None
        self.value = value

    def to_dict(self):
        return {
            "id": self.id,
            "value": self.value,
            "left": self.left.to_dict() if self.left else None,
            "right": self.right.to_dict() if self.right else None
        }
    def insert(self, value, events=None):

        add_event(events, "compare", self, target=value)

        if value < self.value:

            add_event(events, "move_left", self)

            if self.left is None:
                self.left = TreeNode(value)

                add_event(
                    events, "insert", self.left,
                    parent_id=self.id,
                    side="left"
                )

            else:
                self.left.insert(value, events)

        else:

            add_event(events, "move_right", self)

            if self.right is None:
                self.right = TreeNode(value)

                add_event(
                    events, "insert", self.right,
                    parent_id=self.id,
                    side="right"
                )

            else:
                self.right.insert(value, events)
#in order traversal for binary search tree
    #preorder nd postoder for prefix nd postfix
    def inorder(self, result=None, events=None):
        if result is None:
            result = []

        if self.left:
            self.left.inorder(result, events)

        result.append(self.value)
        add_event(events, "visit", self)

        if self.right:
            self.right.inorder(result, events)

        return result
   
            
    def preorder(self, result=None, events=None):
        if result is None:
            result = []

        result.append(self.value)
        add_event(events, "visit", self)

        if self.left:
            self.left.preorder(result, events)

        if self.right:
            self.right.preorder(result, events)

        return result

    def postorder(self, result=None, events=None):
        if result is None:
            result = []

        if self.left:
            self.left.postorder(result, events)

        if self.right:
            self.right.postorder(result, events)

        result.append(self.value)
        add_event(events, "visit", self)

        return result

    def findval(self, value, events=None):

        add_event(events, "compare", self, target=value)

        if value < self.value:

            add_event(events, "move_left", self)

            if self.left is None:
                add_event(events, "not_found", target=value)
                return False

            return self.left.findval(value, events)

        elif value > self.value:

            add_event(events, "move_right", self)

            if self.right is None:
                add_event(events, "not_found", target=value)
                return False

            return self.right.findval(value, events)

        else:
            add_event(events, "found", self)
            return True
        
    def sumofTree(self):
        tot = self.value
        if self.left is not None:
            tot+= self.left.sumofTree()
        if self.right is not None:
            tot+=self.right.sumofTree()
        return tot

    def count(self):
        c = 1
        if self.left is not None:
            c = c + self.left.count()
        if self.right is not None:
            c = c + self.right.count()
        return c
        

    def maximumval(self):
            if self.right is None:
                return self.value

            return self.right.maximumval()
        # maxi = self.value
        # if self.left is not None:
        #     maxi = max(maxi, self.left.maximumval())
        # if self.right is not None:
        #     maxi = max(maxi, self.right.maximumval())
        # return maxi

    def minimumval(self):
            if self.left is None:
                return self.value

            return self.left.minimumval()
        # mini = self.value
        # if self.left is not None:
        #     mini = min(mini, self.left.minimumval())

        # if self.right is not None:
        #     mini = min(mini, self.right.minimumval())

        # return mini

    def height(self):
        left_ht = -1
        right_ht = -1
        if self.left is not None:
            left_ht = self.left.height()
        if self.right is not None:
            right_ht = self.right.height()
        Height = 1 + max(left_ht,right_ht)
        return Height

    def depth(self, value, level=0):
        if self.value == value:
            return level
            
        if value < self.value:
            if self.left is not None:
                return self.left.depth(value, level + 1)
        else:
            if self.right is not None:
                return self.right.depth(value, level + 1)
        return -1

    def leaf(self):
        if self.left is None and self.right is None:
            return 1
        c = 0
        if self.left is not None:
            c = c + self.left.leaf()
        if self.right is not None:
            c = c + self.right.leaf()
        return c

    def Bfs(self, events=None):
        result = []
        q = deque()
        q.append(self)

        while q:
            node = q.popleft()

            result.append(node.value)
            add_event(events, "visit", node)

            if node.left is not None:
                q.append(node.left)

            if node.right is not None:
                q.append(node.right)

        return result

    def deletion(self, value, events=None):

        add_event(events, "compare", self, target=value)

        if value < self.value:

            add_event(events, "move_left", self)

            if self.left is not None:
                self.left = self.left.deletion(value, events)
            else:
                add_event(events, "not_found", target=value)

        elif value > self.value:

            add_event(events, "move_right", self)

            if self.right is not None:
                self.right = self.right.deletion(value, events)
            else:
                add_event(events, "not_found", target=value)

        else:

            add_event(events, "found", self)

            if self.left is None:
                add_event(
                    events, "delete", self,
                    replacement_id=self.right.id if self.right else None
                )
                return self.right

            elif self.right is None:
                add_event(
                    events, "delete", self,
                    replacement_id=self.left.id
                )
                return self.left

            successor = self.right

            add_event(events, "visit", successor)

            while successor.left is not None:
                successor = successor.left
                add_event(events, "visit", successor)

            add_event(
                events, "replace", self,
                new_value=successor.value,
                successor_id=successor.id
            )

            self.value = successor.value

            self.right = self.right.deletion(
                successor.value, events
            )

        return self
                     

                
# tree = TreeNode(6)
# tree.insert(5)
# tree.insert(2)
# tree.insert(4)
# tree.insert(1)
# tree.insert(2)
# tree.insert(4)
# tree.insert(19)
# tree.insert(29)
# tree.insert(11)
# tree.insert(4)
# tree.insert(2)
# # tree.inorder()
# # print("####")
# # tree.postorder()
# # print(tree.findval(2))

# # print(tree.minimumval())
# # print(tree.maximumval())
# # print(tree.sumofTree())
# # print(tree.count())
# # print(tree.height())
# # print(tree.leaf())
# tree = tree.deletion(5)
# tree.Bfs()

class BST:


    def __init__(self):
        self.root = None

    def insert(self, value, events=None):

        if self.root is None:
            self.root = TreeNode(value)

            add_event(
                events, "insert", self.root,
                parent_id=None,
                side=None
            )

        else:
            self.root.insert(value, events)

    def is_empty(self):
        return self.root is None

    def search(self, value, events=None):
        if self.is_empty():
            add_event(events, "not_found", target=value)
            return False

        return self.root.findval(value, events)

    def delete(self, value, events=None):
        if self.is_empty():
            add_event(events, "not_found", target=value)
            return

        self.root = self.root.deletion(value, events)

    def clear(self):
        self.root = None

    def inorder(self, events=None):
        if self.is_empty():
            return []
        return self.root.inorder(events=events)

    def preorder(self, events=None):
        if self.is_empty():
            return []
        return self.root.preorder(events=events)

    def postorder(self, events=None):
        if self.is_empty():
            return []
        return self.root.postorder(events=events)

    def Bfs(self, events=None):
        if self.is_empty():
            return []
        return self.root.Bfs(events=events)

    def sumofTree(self):
        if self.is_empty():
            return 0
        return self.root.sumofTree()

    def count(self):
        if self.is_empty():
            return 0
        return self.root.count()

    def maximumval(self):
        if self.is_empty():
            return None
        return self.root.maximumval()

    def minimumval(self):
        if self.is_empty():
            return None
        return self.root.minimumval()

    def height(self):
        if self.is_empty():
            return -1
        return self.root.height()

    def depth(self, value):
        if self.is_empty():
            return -1
        return self.root.depth(value)

    def leaf(self):
        if self.is_empty():
            return 0
        return self.root.leaf()
    
    def to_dict(self):
        if self.is_empty():
            return None

        return self.root.to_dict()
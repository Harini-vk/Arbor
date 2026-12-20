# Online Python compiler (interpreter)
# Write and run Python online using this editor.
from collections import deque
class TreeNode:

    def __init__(self, value):
        self.left = None
        self.right = None
        self.value = value

    def insert(self,value):
        #left side
        if value < self.value:
            if self.left is None:
                self.left = TreeNode(value)
            else:
                self.left.insert(value)
        else:
            if self.right is None:
                self.right = TreeNode(value)
            else:
                self.right.insert(value)
#in order traversal for binary search tree
    #preorder nd postoder for prefix nd postfix
    
    def inorder(self):
        if self.left:
            self.left.inorder()
        print(self.value)
        if self.right:
            self.right.inorder()
   
            
    def preorder(self):
        print(self.value)
        if self.left:
            self.left.preorder()
        if self.right:
            self.right.preorder()

    def postorder(self):
        if self.left:
            self.left.postorder()
        if self.right:
            self.right.postorder()
        print(self.value)

    def findval(self,value):
        if value < self.value:
            if self.left is None:
                return False
            else:
                return self.left.findval(value)
        elif value > self.value:
            if self.right is None:
                return False
            else:
                return self.right.findval(value)
        else:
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
        maxi = self.value
        # if self.left is not None:
        #     maxi = max(maxi, self.left.maximumval())
        if self.right is not None:
            maxi = max(maxi, self.right.maximumval())
        return maxi

    def minimumval(self):
        mini = self.value
        if self.left is not None:
            mini = min(mini, self.left.minimumval())
        # if self.right is not None:
        #     mini = min(mini, self.right.minimumval())

        return mini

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

    def Bfs(self):
        q = deque()
        q.append(self)
        while q:
            node = q.popleft()
            print(node.value)
            if node.left is not None:
                q.append(node.left)
            if node.right is not None:
                q.append(node.right)

    def deletion(self,value):
        if value < self.value:
            if self.left is not None:
                self.left = self.left.deletion(value)
        elif value > self.value:
            if self.right is not None:
                self.right = self.right.deletion(value)
        else:
            if self.left is None:
                return self.right
            elif self.right is None:
                return self.left
            successor = self.right.minimumval()
            self.value = successor
            self.right = self.right.deletion(successor)
        return self
            
    def clear(self):
        return None
            

                
tree = TreeNode(6)
tree.insert(5)
tree.insert(2)
tree.insert(4)
tree.insert(1)
tree.insert(2)
tree.insert(4)
tree.insert(19)
tree.insert(29)
tree.insert(11)
tree.insert(4)
tree.insert(2)
# tree.inorder()
# print("####")
# tree.postorder()
# print(tree.findval(2))

# print(tree.minimumval())
# print(tree.maximumval())
# print(tree.sumofTree())
# print(tree.count())
# print(tree.height())
# print(tree.leaf())
tree = tree.deletion(5)
tree.Bfs()


        
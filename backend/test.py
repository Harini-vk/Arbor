from trees.python_BST import BST
import json

tree = BST()

for value in [6, 4, 19, 2, 5]:
    tree.insert(value)

events = []

found = tree.search(5, events)

response = {
    "result": found,
    "events": events,
    "tree": tree.to_dict()
}

print(json.dumps(response, indent=4))

events = []
tree.insert(10, events)
print(json.dumps(events, indent=4))

events = []
tree.inorder(events)
print(json.dumps(events, indent=4))

events = []
tree.delete(6, events)
print(json.dumps(events, indent=4))
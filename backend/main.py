
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from trees.python_BST import BST


# Application initialization
app = FastAPI(
    title="Arbor API",
    description="Interactive Tree Visualization Backend",
    version="1.0.0"
)


# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"]
)


# BST instance
tree = BST()


# Request model
class NodeRequest(BaseModel):
    value: int


# Helper functions
def get_stats():
    return {
        "count": tree.count(),
        "sum": tree.sumofTree(),
        "height": tree.height(),
        "minimum": tree.minimumval(),
        "maximum": tree.maximumval(),
        "leaves": tree.leaf()
    }


def build_response(result=None, events=None, before=None):
    return {
        "result": result,
        "events": events if events is not None else [],
        "tree_before": before,
        "tree": tree.to_dict(),
        "stats": get_stats()
    }


# Home endpoint
@app.get("/")
def home():
    return {
        "message": "Welcome to Arbor API",
        "status": "running"
    }


# Get current tree
@app.get("/tree")
def get_tree():
    return build_response()


# Insert node
@app.post("/insert")
def insert_node(request: NodeRequest):
    before = tree.to_dict()
    events = []

    tree.insert(request.value, events)

    return build_response(
        result=True,
        events=events,
        before=before
    )


# Search node
@app.post("/search")
def search_node(request: NodeRequest):
    events = []

    found = tree.search(request.value, events)

    return build_response(
        result=found,
        events=events
    )


# Delete node
@app.delete("/delete/{value}")
def delete_node(value: int):
    before = tree.to_dict()
    events = []

    tree.delete(value, events)

    deleted = any(
        event["type"] == "delete"
        for event in events
    )

    return build_response(
        result=deleted,
        events=events,
        before=before
    )


# Tree traversals
@app.get("/traverse/{order}")
def traverse(order: str):
    events = []

    if order == "inorder":
        result = tree.inorder(events)

    elif order == "preorder":
        result = tree.preorder(events)

    elif order == "postorder":
        result = tree.postorder(events)

    elif order == "bfs":
        result = tree.Bfs(events)

    else:
        raise HTTPException(
            status_code=400,
            detail="Invalid traversal order"
        )

    return build_response(
        result=result,
        events=events
    )


# Tree statistics
@app.get("/stats")
def statistics():
    return get_stats()


# Clear tree
@app.delete("/clear")
def clear_tree():
    before = tree.to_dict()

    tree.clear()

    return build_response(
        result=True,
        events=[{"type": "clear"}],
        before=before
    )

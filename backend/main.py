import os

from fastapi import FastAPI, HTTPException, Header, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from trees.python_BST import BST
from session_manager import session_manager, MAX_NODES


# Application initialization
app = FastAPI(
    title="Arbor API",
    description="Interactive Tree Visualization Backend",
    version="1.0.0"
)


# CORS configuration
allowed_origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173"
]

production_origins = os.getenv("FRONTEND_URL", "")

allowed_origins.extend(
    origin.strip()
    for origin in production_origins.split(",")
    if origin.strip()
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"]
)


# Session identification
def get_session_id(
    x_session_id: str = Header(...)
):
    return x_session_id


# Request model
class NodeRequest(BaseModel):
    value: int


# Helper functions
def get_stats(tree: BST):
    return {
        "count": tree.count(),
        "sum": tree.sumofTree(),
        "height": tree.height(),
        "minimum": tree.minimumval(),
        "maximum": tree.maximumval(),
        "leaves": tree.leaf()
    }


def build_response(
    tree: BST,
    result=None,
    events=None,
    before=None
):
    return {
        "result": result,
        "events": events if events is not None else [],
        "tree_before": before,
        "tree": tree.to_dict(),
        "stats": get_stats(tree)
    }


# Home and health check endpoint
@app.get("/")
def home():
    return {
        "message": "Welcome to Arbor API",
        "status": "running"
    }


# Get current tree
@app.get("/tree")
def get_tree(
    session_id: str = Depends(get_session_id)
):
    with session_manager.get_tree(session_id) as tree:
        return build_response(tree)


# Insert node
@app.post("/insert")
def insert_node(
    request: NodeRequest,
    session_id: str = Depends(get_session_id)
):
    with session_manager.get_tree(session_id) as tree:

        if tree.count() >= MAX_NODES:
            raise HTTPException(
                status_code=400,
                detail=f"Maximum {MAX_NODES} nodes allowed"
            )

        before = tree.to_dict()
        events = []

        tree.insert(request.value, events)

        return build_response(
            tree,
            result=True,
            events=events,
            before=before
        )


# Search node
@app.post("/search")
def search_node(
    request: NodeRequest,
    session_id: str = Depends(get_session_id)
):
    with session_manager.get_tree(session_id) as tree:

        events = []
        found = tree.search(request.value, events)

        return build_response(
            tree,
            result=found,
            events=events
        )


# Delete node
@app.delete("/delete/{value}")
def delete_node(
    value: int,
    session_id: str = Depends(get_session_id)
):
    with session_manager.get_tree(session_id) as tree:

        before = tree.to_dict()
        events = []

        tree.delete(value, events)

        deleted = any(
            event["type"] == "delete"
            for event in events
        )

        return build_response(
            tree,
            result=deleted,
            events=events,
            before=before
        )


# Tree traversals
@app.get("/traverse/{order}")
def traverse(
    order: str,
    session_id: str = Depends(get_session_id)
):
    with session_manager.get_tree(session_id) as tree:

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
            tree,
            result=result,
            events=events
        )


# Tree statistics
@app.get("/stats")
def statistics(
    session_id: str = Depends(get_session_id)
):
    with session_manager.get_tree(session_id) as tree:
        return get_stats(tree)


# Clear tree
@app.delete("/clear")
def clear_tree(
    session_id: str = Depends(get_session_id)
):
    with session_manager.get_tree(session_id) as tree:

        before = tree.to_dict()
        tree.clear()

        return build_response(
            tree,
            result=True,
            events=[{"type": "clear"}],
            before=before
        )
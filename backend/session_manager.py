from contextlib import contextmanager
from dataclasses import dataclass
from threading import RLock
from time import monotonic
from uuid import UUID

from fastapi import HTTPException
from trees.python_BST import BST


SESSION_TIMEOUT = 3600
MAX_SESSIONS = 200
MAX_NODES = 200


@dataclass
class TreeSession:
    tree: BST
    last_accessed: float


class SessionManager:

    def __init__(self):
        self.sessions: dict[str, TreeSession] = {}
        self.lock = RLock()

    def cleanup(self):
        now = monotonic()

        expired = [
            session_id
            for session_id, session in self.sessions.items()
            if now - session.last_accessed >= SESSION_TIMEOUT
        ]

        for session_id in expired:
            del self.sessions[session_id]

    @contextmanager
    def get_tree(self, session_id: str):

        try:
            session_id = str(UUID(session_id))
        except (ValueError, TypeError):
            raise HTTPException(
                status_code=400,
                detail="Invalid session ID"
            )

        with self.lock:
            self.cleanup()

            if session_id not in self.sessions:

                if len(self.sessions) >= MAX_SESSIONS:
                    raise HTTPException(
                        status_code=503,
                        detail="Session limit reached"
                    )

                self.sessions[session_id] = TreeSession(
                    tree=BST(),
                    last_accessed=monotonic()
                )

            session = self.sessions[session_id]

            try:
                yield session.tree
            finally:
                session.last_accessed = monotonic()


session_manager = SessionManager()
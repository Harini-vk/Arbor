from uuid import uuid4

import pytest
from fastapi.testclient import TestClient
from main import app


client = TestClient(app)


@pytest.fixture
def headers():
    return {
        "X-Session-ID": str(uuid4())
    }


def test_health_check():
    response = client.get("/")

    assert response.status_code == 200
    assert response.json()["status"] == "running"


def test_empty_tree(headers):
    response = client.get("/tree", headers=headers)

    assert response.status_code == 200
    assert response.json()["tree"] is None
    assert response.json()["stats"]["count"] == 0


def test_insert(headers):
    response = client.post(
        "/insert",
        json={"value": 50},
        headers=headers
    )

    assert response.status_code == 200

    data = response.json()

    assert data["result"] is True
    assert data["tree"]["value"] == 50
    assert data["stats"]["count"] == 1


def test_search(headers):
    client.post(
        "/insert",
        json={"value": 50},
        headers=headers
    )

    response = client.post(
        "/search",
        json={"value": 50},
        headers=headers
    )

    assert response.status_code == 200
    assert response.json()["result"] is True


def test_delete(headers):
    client.post(
        "/insert",
        json={"value": 50},
        headers=headers
    )

    response = client.delete(
        "/delete/50",
        headers=headers
    )

    assert response.status_code == 200
    assert response.json()["result"] is True
    assert response.json()["tree"] is None


def test_traversal(headers):
    for value in [50, 30, 70]:
        client.post(
            "/insert",
            json={"value": value},
            headers=headers
        )

    response = client.get(
        "/traverse/inorder",
        headers=headers
    )

    assert response.status_code == 200
    assert response.json()["result"] == [30, 50, 70]


def test_statistics(headers):
    client.post(
        "/insert",
        json={"value": 50},
        headers=headers
    )

    response = client.get(
        "/stats",
        headers=headers
    )

    assert response.status_code == 200
    assert response.json()["count"] == 1


def test_clear(headers):
    client.post(
        "/insert",
        json={"value": 50},
        headers=headers
    )

    response = client.delete(
        "/clear",
        headers=headers
    )

    assert response.status_code == 200
    assert response.json()["tree"] is None


def test_invalid_traversal(headers):
    response = client.get(
        "/traverse/invalid",
        headers=headers
    )

    assert response.status_code == 400


def test_missing_session():
    response = client.get("/tree")

    assert response.status_code == 422


def test_invalid_session():
    response = client.get(
        "/tree",
        headers={"X-Session-ID": "invalid"}
    )

    assert response.status_code == 400


def test_invalid_node_value(headers):
    response = client.post(
        "/insert",
        json={"value": "hello"},
        headers=headers
    )

    assert response.status_code == 422


def test_session_isolation():
    user_a = {
        "X-Session-ID": str(uuid4())
    }

    user_b = {
        "X-Session-ID": str(uuid4())
    }

    client.post(
        "/insert",
        json={"value": 50},
        headers=user_a
    )

    client.post(
        "/insert",
        json={"value": 100},
        headers=user_b
    )

    tree_a = client.get(
        "/tree",
        headers=user_a
    ).json()

    tree_b = client.get(
        "/tree",
        headers=user_b
    ).json()

    assert tree_a["tree"]["value"] == 50
    assert tree_b["tree"]["value"] == 100

    client.delete("/clear", headers=user_b)

    tree_a = client.get(
        "/tree",
        headers=user_a
    ).json()

    assert tree_a["tree"]["value"] == 50
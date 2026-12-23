import pytest
from trees.python_BST import BST


@pytest.fixture
def tree():
    bst = BST()

    for value in [50, 30, 70, 20, 40, 60, 80]:
        bst.insert(value)

    return bst


def test_empty_tree():
    bst = BST()

    assert bst.is_empty()
    assert bst.count() == 0
    assert bst.height() == -1
    assert bst.to_dict() is None


def test_insert(tree):
    tree.insert(90)

    assert tree.count() == 8
    assert tree.search(90) is True


def test_search(tree):
    assert tree.search(40) is True
    assert tree.search(999) is False


def test_inorder(tree):
    assert tree.inorder() == [
        20, 30, 40, 50, 60, 70, 80
    ]


def test_preorder(tree):
    assert tree.preorder() == [
        50, 30, 20, 40, 70, 60, 80
    ]


def test_postorder(tree):
    assert tree.postorder() == [
        20, 40, 30, 60, 80, 70, 50
    ]


def test_bfs(tree):
    assert tree.Bfs() == [
        50, 30, 70, 20, 40, 60, 80
    ]


def test_delete_leaf(tree):
    tree.delete(20)

    assert tree.search(20) is False
    assert tree.count() == 6


def test_delete_one_child():
    bst = BST()

    for value in [50, 30, 20]:
        bst.insert(value)

    bst.delete(30)

    assert bst.inorder() == [20, 50]


def test_delete_two_children(tree):
    tree.delete(50)

    assert tree.search(50) is False
    assert tree.inorder() == [
        20, 30, 40, 60, 70, 80
    ]


def test_delete_nonexistent(tree):
    tree.delete(999)

    assert tree.count() == 7


def test_statistics(tree):
    assert tree.count() == 7
    assert tree.sumofTree() == 350
    assert tree.height() == 2
    assert tree.minimumval() == 20
    assert tree.maximumval() == 80
    assert tree.leaf() == 4


def test_duplicates(tree):
    tree.insert(50)

    assert tree.count() == 8
    assert tree.inorder().count(50) == 2


def test_clear(tree):
    tree.clear()

    assert tree.is_empty()
    assert tree.count() == 0


def test_insert_animation_events(tree):
    events = []

    tree.insert(90, events)

    assert any(
        event["type"] == "insert"
        for event in events
    )


def test_traversal_animation_events(tree):
    events = []

    tree.inorder(events)

    assert len(events) == 7

    assert all(
        event["type"] == "visit"
        for event in events
    )
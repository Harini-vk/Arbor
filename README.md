# Arbor — A Tree Visualization Web App

Arbor is an interactive web app that helps you learn and understand tree data structures through visualization. You can insert values and see how the tree grows, delete nodes, and search for specific values. Open the Execution Log to understand how each operation works behind the scenes.

You can also perform different traversal techniques — Inorder, Preorder, Postorder and BFS — and visualize their execution.

There's also a Learn option that helps you understand the concepts and properties of each tree.

As of now, Binary Search Tree (BST) is live, and Binary Tree is in progress.

The idea behind Arbor is to make learning tree data structures a little easier and more interactive.

## Live Demo

[Launch Arbor]((https://arbor-viz.vercel.app/))

## Features

- **Interactive Tree Visualization** — Insert values and watch the tree structure evolve dynamically.
- **Node Operations** — Insert, search and delete nodes interactively.
- **Animated Execution** — Visualize how algorithms navigate through the tree.
- **Execution Log** — Follow the step-by-step execution of tree operations.
- **Tree Traversals** — Perform and visualize different traversal techniques:
  - Inorder
  - Preorder
  - Postorder
  - Breadth-First Search (BFS)
- **Real-time Statistics** — View node count, height, sum, minimum, maximum and leaf count.
- **Learn Mode** — Understand tree concepts, properties and operations through built-in educational content.
- **Session Management** — Maintain independent tree states for individual user sessions.
- **Responsive Interface** — Supports desktop and mobile devices.

## Supported Data Structures

| Data Structure | Status |
|---|---|
| Binary Search Tree (BST) | 🟢 Available |
| Binary Tree | 🟡 In Progress |

## 📸 Screenshots

### Interactive Workspace

<img width="1746" height="902" alt="image" src="https://github.com/user-attachments/assets/37f15a1a-746f-4e2f-9de2-2a8f6aea3ce0" />


### Tree Operations and Execution Log

<img width="1747" height="973" alt="image" src="https://github.com/user-attachments/assets/43f78004-c793-45b7-b310-77881ca36bbf" />

<img width="1752" height="905" alt="image" src="https://github.com/user-attachments/assets/d82a71e3-a0ff-44cc-ba6b-113a9617f564" />


## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite |
| Visualization | React Flow |
| Backend | Python, FastAPI |
| Data Structures | Custom Python implementations |
| API Communication | REST API |
| Testing | Pytest, ESLint, TypeScript |
| CI | GitHub Actions |
| Frontend Hosting | Vercel |
| Backend Hosting | Render |

## 🏗️ System Architecture

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[React Flow Visualization]
    B <-->|REST API| D[FastAPI Backend]
    D --> E[Session Manager]
    E --> F[Tree Data Structures]
    F --> G[Operation Events and Statistics]
    G --> D
```

The frontend handles user interactions, visualization and animations, while the backend manages tree operations, algorithm execution, session states and statistics.

Tree operations are implemented from scratch in Python to strengthen the understanding of fundamental data structures and algorithms.

## 📂 Project Structure

```text
Arbor/
├── .github/
│   └── workflows/
├── backend/
│   ├── trees/
│   ├── tests/
│   ├── main.py
│   ├── session_manager.py
│   └── requirements.txt
├── frontend/
│   ├── public/
│   ├── src/
│   ├── index.html
│   └── package.json
└── README.md
```

## ⚙️ Getting Started

### Backend Setup

```bash
cd backend
python -m venv venv
```

Activate the virtual environment.

Windows:

```bash
venv\Scripts\activate
```

Linux / macOS:

```bash
source venv/bin/activate
```

Install dependencies and start the backend:

```bash
pip install -r requirements.txt
uvicorn main:app --reload
```

Backend: `http://127.0.0.1:8000`

API documentation: `http://127.0.0.1:8000/docs`

### Frontend Setup

Open a separate terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://127.0.0.1:8000
```

Start the development server:

```bash
npm run dev
```

Frontend: `http://localhost:5173`

## Testing and Continuous Integration

Arbor uses GitHub Actions to automatically validate changes pushed to the main branch and submitted through pull requests.

The CI workflow includes:

- Python backend unit tests using Pytest.
- Python dependency validation.
- Frontend linting using ESLint.
- TypeScript type checking.
- Production build validation.

## Project Objectives

Arbor was built to explore the intersection of data structures, algorithm visualization and full-stack web development.

The project focuses on:

- Implementing tree data structures from scratch.
- Understanding recursive algorithms and tree traversals.
- Transforming algorithm execution into interactive visual experiences.
- Building and integrating REST APIs.
- Managing independent user sessions.
- Implementing automated testing and continuous integration.
- Deploying a full-stack application to production.

## Future Enhancements

- Binary Tree support.
- AVL Tree visualization.
- Heap visualization.
- Additional tree algorithms.
- Expanded educational content.

---

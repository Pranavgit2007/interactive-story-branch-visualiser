# DAG Topology Builder & Cycle Detector

A frontend web application that allows users to interactively build Directed Acyclic Graphs (DAGs). This tool is designed to model branching narratives (like dialogue trees in games) while strictly preventing infinite logic loops.

## Features
- **Interactive Canvas**: Drag, drop, and physics-based rendering of graph nodes.
- **Cycle Detection**: Implements a Depth-First Search (DFS) algorithm that intercepts and analyzes edge creation. If a user attempts to connect two nodes that would create a cycle (a back-edge), the algorithm blocks the action to preserve DAG integrity.
- **Exception Handling**: Prevents self-loops and handles safe deletion of existing edges/nodes without breaking the adjacency list.

## Tech Stack
- HTML5 / CSS3
- JavaScript (Vanilla/ES6)
- [vis-network](https://github.com/visjs/vis-network) (For DOM canvas rendering and physics)

## How to Run
Since this is a client-side vanilla JavaScript application, no build tools or local servers are required.
1. Clone the repository.
2. Open `index.html` in any modern web browser.
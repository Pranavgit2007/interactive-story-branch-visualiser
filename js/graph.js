// 1. Initialize Default Graph Data
let nodes = new vis.DataSet([
    { id: 1, label: 'Event 1' },
    { id: 2, label: 'Event 2' }
]);
let edges = new vis.DataSet([
    { from: 1, to: 2, arrows: 'to' }
]);

let container = document.getElementById('graph-container');
let data = { nodes: nodes, edges: edges };

// 2. Configure Graph Rules
let options = {
    manipulation: {
        enabled: false, 
        addEdge: function (data, callback) {
            // Exception 1: No self-loops allowed
            if (data.from === data.to) {
                logMessage("Error: Self-loops are not allowed in a DAG.", "red");
                callback(null);
                return;
            }
            // Exception 2: Run Cycle Detection
            if (detectCycle(data.from, data.to)) {
                logMessage("Blocked: Cycle detected! Edge would violate DAG topology.", "red");
                callback(null);
            } else {
                data.arrows = 'to';
                logMessage("Edge added successfully.", "green");
                callback(data);
            }
        },
        deleteNode: function(data, callback) {
            logMessage("Node deleted.", "black");
            callback(data);
        },
        deleteEdge: function(data, callback) {
            logMessage("Edge deleted.", "black");
            callback(data);
        }
    },
    physics: {
        barnesHut: { gravitationalConstant: -2500 } // Keeps nodes spaced out
    }
};

let network = new vis.Network(container, data, options);
let nodeIdCounter = 3;

// 3. UI Button Listeners
document.getElementById('add-node-btn').addEventListener('click', function() {
    nodes.add({ id: nodeIdCounter, label: 'Event ' + nodeIdCounter });
    nodeIdCounter++;
    logMessage("Added new node.", "black");
});

document.getElementById('add-edge-btn').addEventListener('click', function() {
    network.addEdgeMode();
    logMessage("Select a start node and drag to an end node.", "blue");
});

document.getElementById('delete-btn').addEventListener('click', function() {
    network.deleteSelected();
});

function logMessage(msg, color) {
    let log = document.getElementById('log-msg');
    log.innerText = msg;
    log.style.color = color;
}

// 4. CORE ALGORITHM: DFS Cycle Detection
function detectCycle(startNode, targetNode) {
    let adjList = {};
    
    // Map current edges into an adjacency list
    let currentEdges = edges.get();
    for (let i = 0; i < currentEdges.length; i++) {
        let e = currentEdges[i];
        if (!adjList[e.from]) adjList[e.from] = [];
        adjList[e.from].push(e.to);
    }

    // Temporarily add the hypothetical edge to test it
    if (!adjList[startNode]) adjList[startNode] = [];
    adjList[startNode].push(targetNode);

    let visited = new Set();
    let recursionStack = new Set();

    // Standard Depth-First Search
    function dfs(node) {
        if (recursionStack.has(node)) return true; // Found a back-edge (cycle)
        if (visited.has(node)) return false;

        visited.add(node);
        recursionStack.add(node);

        let neighbors = adjList[node] || [];
        for (let i = 0; i < neighbors.length; i++) {
            if (dfs(neighbors[i])) return true;
        }

        recursionStack.delete(node);
        return false;
    }

    // Run DFS starting from all nodes to ensure no disconnected cycles exist
    let allNodeIds = nodes.getIds();
    for (let i = 0; i < allNodeIds.length; i++) {
        if (dfs(allNodeIds[i])) return true;
    }
    return false;
}
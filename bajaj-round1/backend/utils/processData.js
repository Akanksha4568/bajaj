function processData(data) {

    const invalid_entries = [];
    const duplicate_edges = [];

    const seenEdges = new Set();
    const validEdges = [];

    // Validation + Duplicate Detection
    for (let entry of data) {

        entry = entry.trim();

        const regex = /^[A-Z]->[A-Z]$/;

        if (!regex.test(entry)) {
            invalid_entries.push(entry);
            continue;
        }

        const [parent, child] = entry.split("->");

        if (parent === child) {
            invalid_entries.push(entry);
            continue;
        }

        if (seenEdges.has(entry)) {

            if (!duplicate_edges.includes(entry)) {
                duplicate_edges.push(entry);
            }

            continue;
        }

        seenEdges.add(entry);
        validEdges.push(entry);
    }

    // Graph Construction
    const adj = {};
    const indegree = {};
    const childParent = {};
    const allNodes = new Set();

    for (let edge of validEdges) {

        const [parent, child] = edge.split("->");

        // Multi-parent rule
        if (childParent[child]) {
            continue;
        }

        childParent[child] = parent;

        allNodes.add(parent);
        allNodes.add(child);

        if (!adj[parent]) adj[parent] = [];
        if (!adj[child]) adj[child] = [];

        adj[parent].push(child);

        indegree[parent] = indegree[parent] || 0;
        indegree[child] = (indegree[child] || 0) + 1;
    }

    // Find Roots
    const roots = [];

    for (let node of allNodes) {
        if (!indegree[node]) {
            roots.push(node);
        }
    }

    // Build Tree
    function buildTree(node) {

        const result = {};

        for (const child of adj[node]) {
            result[child] = buildTree(child);
        }

        return result;
    }

    // Depth
    function getDepth(node) {

        if (adj[node].length === 0) {
            return 1;
        }

        let maxDepth = 0;

        for (const child of adj[node]) {
            maxDepth = Math.max(maxDepth, getDepth(child));
        }

        return maxDepth + 1;
    }

    // Cycle Detection
    function hasCycle(node, visited, pathVisited) {

        visited.add(node);
        pathVisited.add(node);

        for (const child of adj[node]) {

            if (!visited.has(child)) {

                if (hasCycle(child, visited, pathVisited)) {
                    return true;
                }

            } else if (pathVisited.has(child)) {
                return true;
            }
        }

        pathVisited.delete(node);
        return false;
    }

    const hierarchies = [];

    // Normal trees
    for (const root of roots) {

        const visited = new Set();
        const pathVisited = new Set();

        const cycle = hasCycle(
            root,
            visited,
            pathVisited
        );

        if (cycle) {

            hierarchies.push({
                root,
                tree: {},
                has_cycle: true
            });

        } else {

            hierarchies.push({
                root,
                tree: {
                    [root]: buildTree(root)
                },
                depth: getDepth(root)
            });
        }
    }

    // Pure Cycle Case
    if (roots.length === 0 && allNodes.size > 0) {

        const smallestNode =
            [...allNodes].sort()[0];

        hierarchies.push({
            root: smallestNode,
            tree: {},
            has_cycle: true
        });
    }
let total_trees = 0;
let total_cycles = 0;

let largest_tree_root = "";
let maxDepth = 0;

for (const item of hierarchies) {

    if (item.has_cycle) {

        total_cycles++;

    } else {

        total_trees++;

        if (
            item.depth > maxDepth ||
            (
                item.depth === maxDepth &&
                (
                    largest_tree_root === "" ||
                    item.root < largest_tree_root
                )
            )
        ) {

            maxDepth = item.depth;
            largest_tree_root = item.root;
        }
    }
}
    return {
        hierarchies,
        invalid_entries,
        duplicate_edges,
        summary: {
    total_trees,
    total_cycles,
    largest_tree_root
}
    };
}

module.exports = processData;
/**
 * Graph Representation & BFS Step Generator
 * Adjacency List, BFS traversal, shortest path
 */

class GraphBFSGenerator {
  constructor() {
    this.stepId = 0;
  }
  
  createStep(overrides = {}) {
    return {
      line: null,
      variables: {},
      data: null,
      pointers: {},
      message: '',
      messageType: 'info',
      output: '',
      highlights: [],
      description: '',
      metadata: {},
      ...overrides
    };
  }
  
  addStep(steps, step) {
    steps.push(step);
    return step;
  }
  
  generate(input) {
    const steps = [];
    const parsed = this.parseInput(input);
    const edges = parsed.edges || [];
    const start = parsed.start || 'A';
    const mode = parsed.mode || 'bfs';
    
    // Build adjacency list
    const adj = new Map();
    edges.forEach(([u, v]) => {
      if (!adj.has(u)) adj.set(u, []);
      if (!adj.has(v)) adj.set(v, []);
      adj.get(u).push(v);
      adj.get(v).push(u);
    });
    
    // Sort neighbors for consistent output
    adj.forEach(neighbors => neighbors.sort());
    
    if (mode === 'representation') {
      return this.demoRepresentation(adj, steps);
    } else {
      return this.demoBFS(adj, start, steps);
    }
  }
  
  parseInput(input) {
    // Handle number input (number of vertices for default graph)
    if (typeof input === 'number') {
      const n = input;
      const edges = [];
      for (let i = 0; i < n - 1; i++) {
        edges.push([String.fromCharCode(65 + i), String.fromCharCode(65 + i + 1)]);
      }
      return { 
        edges, 
        start: 'A',
        mode: 'bfs'
      };
    }
    if (Array.isArray(input)) return { edges: input, start: input[0]?.[0], mode: 'bfs' };
    if (typeof input === 'object' && input !== null) return { 
      edges: input.edges || [['A','B'],['A','C'],['B','D'],['B','E'],['C','F'],['E','F']],
      start: input.start || 'A',
      mode: input.mode || 'bfs'
    };
    // Default graph
    return { 
      edges: [['A','B'],['A','C'],['B','D'],['B','E'],['C','F'],['E','F']],
      start: 'A',
      mode: 'bfs'
    };
  }
  
  demoRepresentation(adj, steps) {
    steps.push(this.createStep({
      message: `Graph Representation: Adjacency List`,
      messageType: 'info',
      description: 'Space: O(V + E). Good for sparse graphs. Fast neighbor iteration.'
    }));
    
    steps.push(this.createStep({
      message: `Vertices: [${[...adj.keys()].join(', ')}]`,
      messageType: 'info',
      data: { graph: this.adjToData(adj), type: 'graph' }
    }));
    
    adj.forEach((neighbors, vertex) => {
      steps.push(this.createStep({
        message: `${vertex} → [${neighbors.join(', ')}]`,
        messageType: 'info',
        data: { graph: this.adjToData(adj), type: 'graph' },
        pointers: { current: vertex }
      }));
    });
    
    steps.push(this.createStep({
      message: `Total: ${adj.size} vertices, ${[...adj.values()].reduce((sum, n) => sum + n.length, 0)/2} edges`,
      messageType: 'success',
      highlights: ['complete'],
      data: { graph: this.adjToData(adj), type: 'graph' }
    }));
    
    return steps;
  }
  
  adjToData(adj) {
    const nodes = [...adj.keys()].map(v => ({ id: v, label: v }));
    const edges = [];
    const seen = new Set();
    adj.forEach((neighbors, u) => {
      neighbors.forEach(v => {
        const key = [u, v].sort().join('-');
        if (!seen.has(key)) {
          seen.add(key);
          edges.push({ from: u, to: v });
        }
      });
    });
    return { nodes, edges };
  }
  
  demoBFS(adj, start, steps) {
    if (!adj.has(start)) {
      steps.push(this.createStep({
        message: `Start vertex "${start}" not in graph`,
        messageType: 'danger'
      }));
      return steps;
    }
    
    steps.push(this.createStep({
      message: `BFS from "${start}"`,
      messageType: 'info',
      description: 'Queue-based level traversal. Visit all nodes at distance d before distance d+1.',
      data: { graph: this.adjToData(adj), type: 'graph' }
    }));
    
    const visited = new Set([start]);
    const queue = [start];
    const result = [start];
    const parent = new Map();
    const level = new Map();
    level.set(start, 0);
    
    steps.push(this.createStep({
      message: `Start: queue = [${start}], visited = {${start}}`,
      messageType: 'info',
      data: { graph: this.adjToData(adj), type: 'graph' },
      pointers: { current: start, queue: start }
    }));
    
    let levelNum = 0;
    while (queue.length > 0) {
      const levelSize = queue.length;
      const levelNodes = [];
      
      steps.push(this.createStep({
        message: `Level ${levelNum}: ${levelSize} nodes in queue`,
        messageType: 'info',
        data: { graph: this.adjToData(adj), type: 'graph' },
        pointers: { queue: queue.join(', ') }
      }));
      
      for (let i = 0; i < levelSize; i++) {
        const current = queue.shift();
        levelNodes.push(current);
        
        steps.push(this.createStep({
          message: `Dequeue "${current}". Visit neighbors: [${adj.get(current).join(', ')}]`,
          messageType: 'info',
          data: { graph: this.adjToData(adj), type: 'graph' },
          pointers: { current, queue: queue.join(', ') || 'empty' }
        }));
        
        for (const neighbor of adj.get(current)) {
          if (!visited.has(neighbor)) {
            visited.add(neighbor);
            queue.push(neighbor);
            parent.set(neighbor, current);
            level.set(neighbor, levelNum + 1);
            result.push(neighbor);
            
            steps.push(this.createStep({
              message: `  "${neighbor}" not visited → enqueue, mark visited`,
              messageType: 'success',
              description: `Parent: ${current}, Level: ${levelNum + 1}`,
              data: { graph: this.adjToData(adj), type: 'graph' },
              pointers: { current: neighbor, queue: queue.join(', ') }
            }));
          } else {
            steps.push(this.createStep({
              message: `  "${neighbor}" already visited → skip`,
              messageType: 'info',
              data: { graph: this.adjToData(adj), type: 'graph' }
            }));
          }
        }
      }
      
      steps.push(this.createStep({
        message: `Level ${levelNum} complete: [${levelNodes.join(', ')}]`,
        messageType: 'success',
        data: { graph: this.adjToData(adj), type: 'graph' }
      }));
      
      levelNum++;
    }
    
    // Show shortest paths from start
    steps.push(this.createStep({
      message: `BFS complete! Traversal order: [${result.join(', ')}]`,
      messageType: 'success',
      highlights: ['complete'],
      data: { graph: this.adjToData(adj), type: 'graph' }
    }));
    
    // Shortest paths
    steps.push(this.createStep({
      message: `Shortest paths from "${start}":`,
      messageType: 'info',
      data: { graph: this.adjToData(adj), type: 'graph' }
    }));
    
    level.forEach((lvl, node) => {
      if (node !== start) {
        // Reconstruct path
        const path = [node];
        let p = parent.get(node);
        while (p) {
          path.unshift(p);
          p = parent.get(p);
        }
        steps.push(this.createStep({
          message: `  to "${node}" (distance ${lvl}): ${path.join(' → ')}`,
          messageType: 'info'
        }));
      }
    });
    
    return steps;
  }
}

const graphBFSGenerator = new GraphBFSGenerator();

export function generateGraphBFSSteps(input) {
  return graphBFSGenerator.generate(input);
}

export { GraphBFSGenerator };
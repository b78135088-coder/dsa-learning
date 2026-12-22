/**
 * Topological Sort Step Generator
 * Kahn's Algorithm (BFS) and DFS
 */

class TopologicalSortGenerator {
  createStep(overrides = {}) {
    return { line: null, variables: {}, data: null, pointers: {}, message: '', messageType: 'info', output: '', highlights: [], description: '', metadata: {}, ...overrides };
  }
  
  generate(input) {
    const steps = [];
    const { edges, mode } = this.parseInput(input);
    const adj = new Map();
    const indegree = new Map();
    
    edges.forEach(([u,v]) => {
      if (!adj.has(u)) adj.set(u, []);
      if (!adj.has(v)) adj.set(v, []);
      adj.get(u).push(v);
      indegree.set(u, (indegree.get(u) || 0));
      indegree.set(v, (indegree.get(v) || 0) + 1);
    });
    
    if (mode === 'dfs') {
      return this.demoDFS(adj, steps);
    }
    return this.demoKahn(adj, indegree, steps);
  }
  
  parseInput(input) { return { edges: input?.edges || [['A','C'],['B','C'],['C','D'],['D','E']], mode: input?.mode || 'kahn' }; }
  
  demoKahn(adj, indegree, steps) {
    steps.push(this.createStep({ message: `Topological Sort (Kahn's BFS)`, messageType: 'info', description: 'Queue nodes with indegree 0. Remove, decrement neighbors. Repeat.' }));
    
    const queue = [...indegree.keys()].filter(n => indegree.get(n) === 0);
    const result = [];
    
    steps.push(this.createStep({ message: `Initial indegree-0 nodes: [${queue.join(', ')}]`, messageType: 'info' }));
    
    while (queue.length) {
      const node = queue.shift();
      result.push(node);
      steps.push(this.createStep({ message: `Remove ${node}. Result: [${result.join(', ')}]`, messageType: 'success' }));
      
      for (const nei of adj.get(node) || []) {
        indegree.set(nei, indegree.get(nei) - 1);
        if (indegree.get(nei) === 0) queue.push(nei);
      }
    }
    
    steps.push(this.createStep({ message: result.length === indegree.size ? `Topological order: [${result.join(', ')}]` : 'Cycle detected! No valid ordering.', messageType: result.length === indegree.size ? 'success' : 'danger', highlights: ['complete'] }));
    return steps;
  }
  
  demoDFS(adj, steps) {
    steps.push(this.createStep({ message: `Topological Sort (DFS)`, messageType: 'info', description: 'Post-order DFS. Reverse of finish times gives topological order.' }));
    
    const visited = new Set(), result = [];
    const dfs = (node) => {
      visited.add(node);
      for (const nei of adj.get(node) || []) if (!visited.has(nei)) dfs(nei);
      result.push(node);
    };
    
    for (const node of adj.keys()) if (!visited.has(node)) dfs(node);
    result.reverse();
    
    steps.push(this.createStep({ message: `Topological order: [${result.join(', ')}]`, messageType: 'success', highlights: ['complete'] }));
    return steps;
  }
}

export function generateTopologicalSortSteps(input) { return new TopologicalSortGenerator().generate(input); }
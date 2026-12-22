/**
 * Cycle Detection in Graph Step Generator
 */

class CycleDetectionGraphGenerator {
  createStep(overrides = {}) {
    return { line: null, variables: {}, data: null, pointers: {}, message: '', messageType: 'info', output: '', highlights: [], description: '', metadata: {}, ...overrides };
  }
  
  generate(input) {
    const steps = [];
    const { edges, mode } = this.parseInput(input);
    const adj = new Map();
    edges.forEach(([u,v]) => {
      if (!adj.has(u)) adj.set(u, []);
      if (!adj.has(v)) adj.set(v, []);
      adj.get(u).push(v);
      if (mode !== 'directed') adj.get(v).push(u);
    });
    
    steps.push(this.createStep({ message: `Cycle Detection (${mode === 'directed' ? 'Directed' : 'Undirected'})`, messageType: 'info', description: mode === 'directed' ? 'DFS with 3 states: unvisited(0), visiting(1), visited(2). Back edge to visiting = cycle.' : 'DFS with parent tracking. Visited neighbor != parent = cycle.' }));
    
    const visited = new Map(); // 0=unvisited, 1=visiting, 2=visited
    let hasCycle = false;
    
    const dfs = (node, parent) => {
      visited.set(node, 1);
      for (const nei of adj.get(node) || []) {
        if (!visited.has(nei)) {
          steps.push(this.createStep({ message: `Visit ${nei} from ${node}`, messageType: 'info' }));
          if (dfs(nei, node)) return true;
        } else if (visited.get(nei) === 1 && nei !== parent) {
          hasCycle = true;
          steps.push(this.createStep({ message: `Back edge ${node}-${nei} found! CYCLE`, messageType: 'danger', highlights: ['found'] }));
          return true;
        }
      }
      visited.set(node, 2);
      return false;
    };
    
    for (const node of adj.keys()) {
      if (!visited.has(node)) dfs(node, null);
      if (hasCycle) break;
    }
    
    steps.push(this.createStep({ message: hasCycle ? 'Graph HAS a cycle' : 'Graph is ACYCLIC', messageType: hasCycle ? 'danger' : 'success', highlights: ['complete'] }));
    return steps;
  }
  
  parseInput(input) { return { edges: input?.edges || [['A','B'],['B','C'],['C','A']], mode: input?.mode || 'undirected' }; }
}

export function generateCycleDetectionGraphSteps(input) { return new CycleDetectionGraphGenerator().generate(input); }
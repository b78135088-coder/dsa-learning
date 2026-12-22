/**
 * Connected Components Step Generator
 */

class ConnectedComponentsGenerator {
  createStep(overrides = {}) {
    return { line: null, variables: {}, data: null, pointers: {}, message: '', messageType: 'info', output: '', highlights: [], description: '', metadata: {}, ...overrides };
  }
  
  generate(input) {
    const steps = [];
    const { edges } = this.parseInput(input);
    const adj = new Map();
    edges.forEach(([u,v]) => {
      if (!adj.has(u)) adj.set(u, []);
      if (!adj.has(v)) adj.set(v, []);
      adj.get(u).push(v);
      adj.get(v).push(u);
    });
    
    steps.push(this.createStep({ message: `Find Connected Components`, messageType: 'info', description: 'DFS/BFS from each unvisited node. Each traversal = one component.' }));
    
    const visited = new Set(), components = [];
    const nodes = [...adj.keys()];
    
    for (const node of nodes) {
      if (!visited.has(node)) {
        const component = [];
        const dfs = (n) => {
          visited.add(n);
          component.push(n);
          for (const nei of adj.get(n)) if (!visited.has(nei)) dfs(nei);
        };
        dfs(node);
        components.push(component);
        steps.push(this.createStep({ message: `Component: [${component.join(', ')}]`, messageType: 'success' }));
      }
    }
    
    steps.push(this.createStep({ message: `${components.length} components: ${components.map(c => `[${c.join(', ')}]`).join(', ')}`, messageType: 'success', highlights: ['complete'] }));
    return steps;
  }
  
  parseInput(input) { return { edges: input?.edges || [['A','B'],['C','D'],['D','E'],['F','G']] }; }
}

export function generateConnectedComponentsSteps(input) { return new ConnectedComponentsGenerator().generate(input); }
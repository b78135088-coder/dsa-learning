/**
 * DFS Step Generator
 */

class DFSGenerator {
  createStep(overrides = {}) {
    const step = { line: null, variables: {}, data: null, pointers: {}, message: '', messageType: 'info', output: '', highlights: [], description: '', metadata: {}, ...overrides };
    if (!step.data && this._graphData) step.data = { graph: this._graphData, type: 'graph' };
    if (this._currentNode !== undefined && !step.pointers?.current) step.pointers = { ...step.pointers, current: this._currentNode };
    return step;
  }
  
  _toGraphData(adj) {
    const nodes = [...adj.keys()].map((id) => ({ id, label: id }));
    const edges = [];
    const seen = new Set();
    adj.forEach((neighbors, u) => {
      neighbors.forEach((v) => {
        const key = [u, v].sort().join('-');
        if (!seen.has(key)) { seen.add(key); edges.push({ from: u, to: v }); }
      });
    });
    return { nodes, edges };
  }

  generate(input) {
    const steps = [];
    const { edges, start } = this.parseInput(input);
    const adj = new Map();
    edges.forEach(([u,v]) => {
      if (!adj.has(u)) adj.set(u, []);
      if (!adj.has(v)) adj.set(v, []);
      adj.get(u).push(v);
      adj.get(v).push(u);
    });
    adj.forEach(n => n.sort());
    this._graphData = this._toGraphData(adj);
    this._currentNode = start;
    
    steps.push(this.createStep({ message: `DFS from ${start}`, messageType: 'info', description: 'Go deep along one path, backtrack at a dead end.', pointers: { current: start } }));
    
    const visited = new Set(), result = [];
    const dfs = (node) => {
      this._currentNode = node;
      visited.add(node);
      result.push(node);
      steps.push(this.createStep({ message: `Visit ${node}`, messageType: 'info', variables: { visited: [...visited], result: [...result] }, pointers: { current: node } }));
      for (const nei of adj.get(node)) if (!visited.has(nei)) dfs(nei);
    };
    dfs(start);
    this._currentNode = start;
    steps.push(this.createStep({ message: `DFS order: [${result.join(', ')}]`, messageType: 'success', highlights: ['complete'], variables: { visited: [...visited], result: [...result] } }));
    return steps;
  }
  
  parseInput(input) { return { edges: input?.edges || [['A','B'],['A','C'],['B','D'],['B','E'],['C','F']], start: input?.start || 'A' }; }
}

export function generateDFSSteps(input) { return new DFSGenerator().generate(input); }
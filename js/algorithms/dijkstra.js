/**
 * Dijkstra's Algorithm Step Generator
 */

class DijkstraGenerator {
  createStep(overrides = {}) {
    const step = { line: null, variables: {}, data: null, pointers: {}, message: '', messageType: 'info', output: '', highlights: [], description: '', metadata: {}, ...overrides };
    if (!step.data && this._graphData) step.data = { graph: this._graphData, type: 'graph' };
    if (this._currentNode !== undefined && !step.pointers?.current) step.pointers = { ...step.pointers, current: this._currentNode };
    return step;
  }
  
  _toGraphData(edges) {
    const nodeSet = new Set();
    edges.forEach(([u, v]) => { nodeSet.add(u); nodeSet.add(v); });
    const nodes = [...nodeSet].sort().map((id) => ({ id, label: id }));
    const graphEdges = edges.map(([u, v, w]) => ({ from: u, to: v, weight: w }));
    return { nodes, edges: graphEdges };
  }

  generate(input) {
    const steps = [];
    const { edges, start } = this.parseInput(input);
    const adj = new Map();
    
    edges.forEach(([u,v,w]) => {
      if (!adj.has(u)) adj.set(u, []);
      adj.get(u).push({to: v, weight: w});
    });
    this._graphData = this._toGraphData(edges);
    this._currentNode = start;
    
    steps.push(this.createStep({ message: `Dijkstra from ${start}`, messageType: 'info', description: 'Min priority queue. Always expand the closest unvisited node.', variables: { dist: { [start]: 0 } }, pointers: { current: start } }));
    
    const dist = new Map(), prev = new Map();
    const nodes = new Set([start]);
    edges.forEach(([u,v]) => { nodes.add(u); nodes.add(v); });
    nodes.forEach(n => dist.set(n, Infinity));
    dist.set(start, 0);
    
    const pq = [{dist: 0, node: start}];
    const visited = new Set();
    
    while (pq.length) {
      pq.sort((a,b) => a.dist - b.dist);
      const {dist: d, node: u} = pq.shift();
      if (visited.has(u)) continue;
      visited.add(u);
      this._currentNode = u;
      steps.push(this.createStep({ message: `Visit ${u} (dist=${d})`, messageType: 'success', variables: { dist: Object.fromEntries([...dist.entries()].map(([k, v]) => [k, v === Infinity ? '∞' : v])), visited: [...visited] }, pointers: { current: u } }));
      
      for (const {to: v, weight} of adj.get(u) || []) {
        const alt = d + weight;
        if (alt < dist.get(v)) {
          dist.set(v, alt);
          prev.set(v, u);
          pq.push({dist: alt, node: v});
          this._currentNode = v;
          steps.push(this.createStep({ message: `Relax ${u}→${v}: ${dist.get(v)}`, messageType: 'info', variables: { dist: Object.fromEntries([...dist.entries()].map(([k, val]) => [k, val === Infinity ? '∞' : val])), visited: [...visited] }, pointers: { current: v } }));
        }
      }
    }
    
    this._currentNode = start;
    steps.push(this.createStep({ message: `Distances: ${[...dist.entries()].map(([n,d]) => `${n}:${d===Infinity?'∞':d}`).join(', ')}`, messageType: 'success', highlights: ['complete'], variables: { dist: Object.fromEntries([...dist.entries()].map(([k, v]) => [k, v === Infinity ? '∞' : v])) } }));
    return steps;
  }
  
  parseInput(input) { return { edges: input?.edges || [['A','B',4],['A','C',2],['B','C',5],['B','D',10],['C','E',3],['E','D',4],['D','F',11]], start: input?.start || 'A' }; }
}

export function generateDijkstraSteps(input) { return new DijkstraGenerator().generate(input); }
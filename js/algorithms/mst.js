/**
 * Minimum Spanning Tree Step Generator
 * Prim's and Kruskal's
 */

class MSTGenerator {
  createStep(overrides = {}) {
    return { line: null, variables: {}, data: null, pointers: {}, message: '', messageType: 'info', output: '', highlights: [], description: '', metadata: {}, ...overrides };
  }
  
  generate(input) {
    const steps = [];
    const { edges, mode } = this.parseInput(input);
    const ed = edges || [['A','B',4],['A','C',2],['B','C',1],['B','D',5],['C','D',8],['C','E',10],['D','E',2],['D','Z',6],['E','Z',2]];
    
    if (mode === 'kruskal') {
      return this.demoKruskal(ed, steps);
    }
    return this.demoPrim(ed, steps);
  }
  
  parseInput(input) { return { edges: input?.edges, mode: input?.mode || 'prim' }; }
  
  demoPrim(edges, steps) {
    const adj = new Map();
    edges.forEach(([u,v,w]) => {
      if (!adj.has(u)) adj.set(u, []);
      if (!adj.has(v)) adj.set(v, []);
      adj.get(u).push({to: v, w});
      adj.get(v).push({to: u, w});
    });
    
    steps.push(this.createStep({ message: `Prim's MST`, messageType: 'info', description: 'Grow tree from arbitrary start. Always add minimum weight edge crossing cut.' }));
    
    const start = 'A';
    const visited = new Set([start]);
    const pq = [];
    adj.get(start).forEach(e => pq.push({w: e.w, u: start, v: e.to}));
    pq.sort((a,b) => a.w - b.w);
    
    const mst = [];
    while (pq.length && mst.length < [...adj.keys()].length - 1) {
      const {w, u, v} = pq.shift();
      if (visited.has(v)) continue;
      visited.add(v);
      mst.push([u, v, w]);
      steps.push(this.createStep({ message: `Add edge ${u}-${v} (w=${w})`, messageType: 'success' }));
      (adj.get(v) || []).forEach(e => { if (!visited.has(e.to)) pq.push({w: e.w, u: v, v: e.to}); });
      pq.sort((a,b) => a.w - b.w);
    }
    
    steps.push(this.createStep({ message: `MST edges: ${mst.map(e => `${e[0]}-${e[1]}(${e[2]})`).join(', ')}`, messageType: 'success', highlights: ['complete'] }));
    return steps;
  }
  
  demoKruskal(edges, steps) {
    steps.push(this.createStep({ message: `Kruskal's MST`, messageType: 'info', description: 'Sort edges by weight. Add if it does not create cycle (DSU).' }));
    
    const sorted = [...edges].sort((a,b) => a[2] - b[2]);
    const nodes = new Set();
    edges.forEach(([u,v]) => { nodes.add(u); nodes.add(v); });
    
    const parent = {}, rank = {};
    nodes.forEach(n => { parent[n] = n; rank[n] = 0; });
    const find = (x) => parent[x] !== x ? parent[x] = find(parent[x]) : x;
    const union = (x,y) => { const rx=find(x), ry=find(y); if(rx===ry) return false; if(rank[rx]<rank[ry]) parent[rx]=ry; else if(rank[rx]>rank[ry]) parent[ry]=rx; else { parent[ry]=rx; rank[rx]++; } return true; };
    
    const mst = [];
    for (const [u,v,w] of sorted) {
      if (union(u,v)) {
        mst.push([u,v,w]);
        steps.push(this.createStep({ message: `Add ${u}-${v} (w=${w})`, messageType: 'success' }));
        if (mst.length === nodes.size - 1) break;
      } else {
        steps.push(this.createStep({ message: `Skip ${u}-${v} (cycle)`, messageType: 'info' }));
      }
    }
    
    steps.push(this.createStep({ message: `MST: ${mst.map(e => `${e[0]}-${e[1]}(${e[2]})`).join(', ')}`, messageType: 'success', highlights: ['complete'] }));
    return steps;
  }
  
  parseInput(input) { return { edges: input?.edges, mode: input?.mode || 'prim' }; }
}

export function generateMSTSteps(input) { return new MSTGenerator().generate(input); }
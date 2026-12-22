/**
 * Bellman-Ford Step Generator
 * Shortest path with negative edges
 */

class BellmanFordGenerator {
  createStep(overrides = {}) {
    return { line: null, variables: {}, data: null, pointers: {}, message: '', messageType: 'info', output: '', highlights: [], description: '', metadata: {}, ...overrides };
  }
  
  generate(input) {
    const steps = [];
    const { edges, start } = this.parseInput(input);
    const ed = edges || [['A','B',4],['A','C',2],['B','C',-3],['B','D',2],['C','D',3],['D','E',-1]];
    const s = start || 'A';
    
    steps.push(this.createStep({ message: `Bellman-Ford from ${s}`, messageType: 'info', description: 'Relax all edges V-1 times. Handles negative weights. Detects negative cycles.' }));
    
    const nodes = new Set();
    ed.forEach(([u,v]) => { nodes.add(u); nodes.add(v); });
    
    const dist = {};
    nodes.forEach(n => dist[n] = Infinity);
    dist[s] = 0;
    
    for (let i = 1; i < nodes.size; i++) {
      let updated = false;
      for (const [u, v, w] of ed) {
        if (dist[u] !== Infinity && dist[u] + w < dist[v]) {
          dist[v] = dist[u] + w;
          steps.push(this.createStep({ message: `Relax ${u}→${v}: ${dist[v]} (${dist[u]} + ${w})`, messageType: 'success' }));
          updated = true;
        }
      }
      if (!updated) {
        steps.push(this.createStep({ message: `Early exit at iteration ${i}`, messageType: 'info' }));
        break;
      }
    }
    
    // Negative cycle check
    let hasNegCycle = false;
    for (const [u, v, w] of ed) {
      if (dist[u] !== Infinity && dist[u] + w < dist[v]) {
        hasNegCycle = true;
        steps.push(this.createStep({ message: `Negative cycle detected!`, messageType: 'danger', highlights: ['found'] }));
        break;
      }
    }
    
    steps.push(this.createStep({ message: hasNegCycle ? 'Negative cycle exists!' : `Distances: ${Object.entries(dist).map(([n,d]) => `${n}:${d===Infinity?'∞':d}`).join(', ')}`, messageType: hasNegCycle ? 'danger' : 'success', highlights: ['complete'] }));
    return steps;
  }
  
  parseInput(input) { return { edges: input?.edges || [['A','B',4],['A','C',2],['B','C',-3],['B','D',2],['C','D',3],['D','E',-1]], start: input?.start || 'A' }; }
}

export function generateBellmanFordSteps(input) { return new BellmanFordGenerator().generate(input); }
/**
 * Disjoint Set Union (DSU) Step Generator
 */

class DSUGenerator {
  createStep(overrides = {}) {
    return { line: null, variables: {}, data: null, pointers: {}, message: '', messageType: 'info', output: '', highlights: [], description: '', metadata: {}, ...overrides };
  }
  
  generate(input) {
    const steps = [];
    const { n, operations } = this.parseInput(input);
    const size = n || 5;
    const ops = operations || [['union',0,1],['union',2,3],['union',0,2],['find',0],['find',4]];
    
    const parent = Array(size).fill(0).map((_,i) => i);
    const rank = Array(size).fill(0);
    
    const find = (x) => {
      if (parent[x] !== x) {
        steps.push(this.createStep({ message: `Path compress: ${x} → ${parent[x]}`, messageType: 'info' }));
        parent[x] = find(parent[x]);
      }
      return parent[x];
    };
    
    const union = (x, y) => {
      const rx = find(x), ry = find(y);
      if (rx === ry) return false;
      if (rank[rx] < rank[ry]) parent[rx] = ry;
      else if (rank[rx] > rank[ry]) parent[ry] = rx;
      else { parent[ry] = rx; rank[rx]++; }
      steps.push(this.createStep({ message: `Union ${x} and ${y} (roots ${rx}, ${ry})`, messageType: 'success' }));
      return true;
    };
    
    steps.push(this.createStep({ message: `DSU with ${size} elements`, messageType: 'info', description: 'Path compression + union by rank. Near O(1) amortized.' }));
    
    ops.forEach(op => {
      if (op[0] === 'union') union(op[1], op[2]);
      else steps.push(this.createStep({ message: `Find ${op[1]} → root ${find(op[1])}`, messageType: 'info' }));
    });
    
    steps.push(this.createStep({ message: `Final parents: [${parent.join(', ')}]`, messageType: 'success', highlights: ['complete'] }));
    return steps;
  }
  
  parseInput(input) { return { n: input?.n || 5, operations: input?.operations || [['union',0,1],['union',2,3],['union',0,2],['find',0],['find',4]] }; }
}

export function generateDUSteps(input) { return new DSUGenerator().generate(input); }
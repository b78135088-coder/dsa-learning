/**
 * Fenwick Tree (BIT) Step Generator
 */

class FenwickTreeGenerator {
  createStep(overrides = {}) {
    return { line: null, variables: {}, data: null, pointers: {}, message: '', messageType: 'info', output: '', highlights: [], description: '', metadata: {}, ...overrides };
  }
  
  generate(input) {
    const steps = [];
    const { array } = this.parseInput(input);
    const arr = array || [3, 2, -1, 6, 5, 4, -3, 3, 7, 2, 3];
    const n = arr.length;
    
    const BIT = Array(n + 1).fill(0);
    const lowbit = (x) => x & -x;
    const update = (i, delta) => {
      while (i <= n) {
        BIT[i] += delta;
        i += lowbit(i);
      }
    };
    const query = (i) => {
      let sum = 0;
      while (i > 0) {
        sum += BIT[i];
        i -= lowbit(i);
      }
      return sum;
    };
    
    steps.push(this.createStep({ message: `Fenwick Tree (BIT) on [${arr.join(', ')}]`, messageType: 'info', description: 'BIT[i] stores sum of range [i-lowbit(i)+1, i]. Update/query in O(log n).' }));
    
    // Build
    arr.forEach((val, i) => {
      update(i + 1, val);
      steps.push(this.createStep({ message: `Add ${val} at index ${i+1}`, messageType: 'info' }));
    });
    
    steps.push(this.createStep({ message: `BIT: [${BIT.slice(1).join(', ')}]`, messageType: 'info' }));
    
    // Queries
    steps.push(this.createStep({ message: `Prefix sum query(5) = ${query(5)}`, messageType: 'success' }));
    steps.push(this.createStep({ message: `Range sum[2..7] = query(7) - query(1) = ${query(7) - query(1)}`, messageType: 'success' }));
    
    // Update
    update(3, 10);
    steps.push(this.createStep({ message: `Update index 3 by +10`, messageType: 'info' }));
    steps.push(this.createStep({ message: `New query(5) = ${query(5)}`, messageType: 'success', highlights: ['complete'] }));
    return steps;
  }
  
  parseInput(input) { return { array: input?.array || [3, 2, -1, 6, 5, 4, -3, 3, 7, 2, 3] }; }
}

export function generateFenwickTreeSteps(input) { return new FenwickTreeGenerator().generate(input); }
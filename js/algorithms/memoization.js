/**
 * Memoization (Top-Down DP) Step Generator
 */

class MemoizationGenerator {
  createStep(overrides = {}) {
    return { line: null, variables: {}, data: null, pointers: {}, message: '', messageType: 'info', output: '', highlights: [], description: '', metadata: {}, ...overrides };
  }
  
  generate(input) {
    const steps = [];
    
    steps.push(this.createStep({ message: `Memoization (Top-Down DP)`, messageType: 'info', description: 'Recursive function + cache. Check cache before computing. Store result after computing.' }));
    
    // Example: Grid paths
    const m = 3, n = 3;
    const memo = new Map();
    
    const paths = (r, c) => {
      if (r === m-1 && c === n-1) return 1;
      if (r >= m || c >= n) return 0;
      const key = `${r},${c}`;
      if (memo.has(key)) {
        steps.push(this.createStep({ message: `Cache hit: paths(${r},${c}) = ${memo.get(key)}`, messageType: 'success' }));
        return memo.get(key);
      }
      const result = paths(r+1, c) + paths(r, c+1);
      memo.set(key, result);
      steps.push(this.createStep({ message: `paths(${r},${c}) = ${result} (computed)`, messageType: 'info' }));
      return result;
    };
    
    steps.push(this.createStep({ message: `Grid paths from (0,0) to (${m-1},${n-1})`, messageType: 'info' }));
    const ans = paths(0, 0);
    steps.push(this.createStep({ message: `Total paths: ${ans}`, messageType: 'success', highlights: ['complete'] }));
    return steps;
  }
}

export function generateMemoizationSteps(input) { return new MemoizationGenerator().generate(input); }
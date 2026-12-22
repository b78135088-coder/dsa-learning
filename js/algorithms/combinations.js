/**
 * Generate Combinations Step Generator
 * Choose k from n
 */

class CombinationsGenerator {
  constructor() {
    this.stepId = 0;
  }
  
  createStep(overrides = {}) {
    return {
      line: null,
      variables: {},
      data: null,
      pointers: {},
      message: '',
      messageType: 'info',
      output: '',
      highlights: [],
      description: '',
      metadata: {},
      ...overrides
    };
  }
  
  addStep(steps, step) {
    steps.push(step);
    return step;
  }
  
  generate(input) {
    const steps = [];
    const { array, k } = this.parseInput(input);
    const arr = array || [1, 2, 3, 4];
    const targetK = k || 2;
    const n = arr.length;
    const result = [];
    
    steps.push(this.createStep({
      message: `Generate all combinations of ${targetK} from [${arr.join(', ')}]`,
      messageType: 'info',
      description: `Choose ${targetK} from ${n}. C(${n},${targetK}) = ${this.combination(n, targetK)} combinations.`
    }));
    
    const combine = (start, current) => {
      if (current.length === targetK) {
        result.push([...current]);
        steps.push(this.createStep({
          message: `Combination: [${current.join(', ')}]`,
          messageType: 'success',
          variables: { current: [...current], resultCount: result.length }
        }));
        return;
      }
      
      for (let i = start; i < n; i++) {
        steps.push(this.createStep({
          message: `Choose ${arr[i]} (index ${i}), remaining needed: ${targetK - current.length - 1}`,
          messageType: 'info',
          variables: { current: [...current], i }
        }));
        
        current.push(arr[i]);
        combine(i + 1, current);
        current.pop();
        
        steps.push(this.createStep({
          message: `Backtrack: remove ${arr[i]}`,
          messageType: 'info',
          variables: { current: [...current] }
        }));
      }
    };
    
    combine(0, []);
    
    steps.push(this.createStep({
      message: `All ${result.length} combinations: ${result.map(r => `[${r.join(', ')}]`).join(', ')}`,
      messageType: 'success',
      highlights: ['complete']
    }));
    
    return steps;
  }
  
  combination(n, k) {
    if (k > n) return 0;
    let res = 1;
    for (let i = 1; i <= k; i++) {
      res = res * (n - k + i) / i;
    }
    return res;
  }
  
  parseInput(input) {
    if (Array.isArray(input)) return { array: input, k: 2 };
    if (typeof input === 'object') return { 
      array: input.array || [1, 2, 3, 4],
      k: input.k || 2
    };
    return { array: [1, 2, 3, 4], k: 2 };
  }
}

const combinationsGenerator = new CombinationsGenerator();

export function generateCombinationsSteps(input) {
  return combinationsGenerator.generate(input);
}

export { CombinationsGenerator };
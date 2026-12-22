/**
 * Generate All Subsets Step Generator
 * Bitmask and recursive approaches
 */

class SubsetsGenerator {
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
    const { array, mode } = this.parseInput(input);
    const arr = array || [1, 2, 3];
    const n = arr.length;
    
    if (mode === 'bitmask') {
      return this.demoBitmask(arr, steps);
    } else {
      return this.demoRecursive(arr, steps);
    }
  }
  
  parseInput(input) {
    if (Array.isArray(input)) return { array: input, mode: 'recursive' };
    if (typeof input === 'object') return { 
      array: input.array || [1, 2, 3],
      mode: input.mode || 'recursive'
    };
    return { array: [1, 2, 3], mode: 'recursive' };
  }
  
  demoRecursive(arr, steps) {
    const n = arr.length;
    const result = [];
    
    steps.push(this.createStep({
      message: `Generate all subsets of [${arr.join(', ')}] using recursion`,
      messageType: 'info',
      description: 'For each element: either include it or exclude it. 2^n total subsets.'
    }));
    
    const backtrack = (index, current) => {
      if (index === n) {
        result.push([...current]);
        steps.push(this.createStep({
          message: `Subset found: [${current.join(', ')}]`,
          messageType: 'success',
          description: `Total subsets so far: ${result.length}`,
          variables: { current: [...current], result: [...result.map(r => `[${r.join(', ')}]`)] }
        }));
        return;
      }
      
      // Exclude current element
      steps.push(this.createStep({
        message: `Index ${index}: Exclude ${arr[index]}`,
        messageType: 'info',
        variables: { current: [...current], index }
      }));
      backtrack(index + 1, current);
      
      // Include current element
      current.push(arr[index]);
      steps.push(this.createStep({
        message: `Index ${index}: Include ${arr[index]}`,
        messageType: 'info',
        variables: { current: [...current], index }
      }));
      backtrack(index + 1, current);
      
      current.pop();
    };
    
    backtrack(0, []);
    
    steps.push(this.createStep({
      message: `All ${result.length} subsets: ${result.map(r => `[${r.join(', ')}]`).join(', ')}`,
      messageType: 'success',
      highlights: ['complete']
    }));
    
    return steps;
  }
  
  demoBitmask(arr, steps) {
    const n = arr.length;
    const total = 1 << n;
    const result = [];
    
    steps.push(this.createStep({
      message: `Generate all subsets using bitmask (0 to ${total - 1})`,
      messageType: 'info',
      description: 'Each bit represents whether to include that element. 2^n subsets.'
    }));
    
    for (let mask = 0; mask < total; mask++) {
      const subset = [];
      for (let i = 0; i < n; i++) {
        if (mask & (1 << i)) {
          subset.push(arr[i]);
        }
      }
      result.push(subset);
      
      steps.push(this.createStep({
        message: `Mask ${mask} (${mask.toString(2).padStart(n, '0')}): [${subset.join(', ')}]`,
        messageType: 'info',
        variables: { mask, binary: mask.toString(2).padStart(n, '0'), subset: [...subset] }
      }));
    }
    
    steps.push(this.createStep({
      message: `All ${result.length} subsets generated`,
      messageType: 'success',
      highlights: ['complete']
    }));
    
    return steps;
  }
}

const subsetsGenerator = new SubsetsGenerator();

export function generateSubsetsSteps(input) {
  return subsetsGenerator.generate(input);
}

export { SubsetsGenerator };
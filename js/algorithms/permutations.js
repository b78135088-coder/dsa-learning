/**
 * Generate Permutations Step Generator
 * Backtracking with swapping
 */

class PermutationsGenerator {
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
    const { array } = this.parseInput(input);
    const arr = [...(array || [1, 2, 3])];
    const n = arr.length;
    const result = [];
    
    steps.push(this.createStep({
      message: `Generate all permutations of [${arr.join(', ')}]`,
      messageType: 'info',
      description: 'Swap each element to first position, recursively permute rest. n! permutations.'
    }));
    
    const permute = (start) => {
      if (start === n) {
        result.push([...arr]);
        steps.push(this.createStep({
          message: `Permutation: [${arr.join(', ')}]`,
          messageType: 'success',
          variables: { current: [...arr], resultCount: result.length }
        }));
        return;
      }
      
      for (let i = start; i < n; i++) {
        steps.push(this.createStep({
          message: `Swap index ${start} (${arr[start]}) with index ${i} (${arr[i]})`,
          messageType: 'swap',
          variables: { arr: [...arr], start, i }
        }));
        
        [arr[start], arr[i]] = [arr[i], arr[start]];
        
        permute(start + 1);
        
        // Backtrack
        [arr[start], arr[i]] = [arr[i], arr[start]];
        
        if (i !== start) {
          steps.push(this.createStep({
            message: `Backtrack: swap back`,
            messageType: 'info',
            variables: { arr: [...arr] }
          }));
        }
      }
    };
    
    permute(0);
    
    steps.push(this.createStep({
      message: `All ${result.length} permutations generated`,
      messageType: 'success',
      highlights: ['complete']
    }));
    
    return steps;
  }
  
  parseInput(input) {
    if (Array.isArray(input)) return { array: input };
    if (typeof input === 'object') return { array: input.array || [1, 2, 3] };
    return { array: [1, 2, 3] };
  }
}

const permutationsGenerator = new PermutationsGenerator();

export function generatePermutationsSteps(input) {
  return permutationsGenerator.generate(input);
}

export { PermutationsGenerator };
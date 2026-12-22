/**
 * Combination Sum Step Generator
 * Find combinations that sum to target (elements can be reused)
 */

class CombinationSumGenerator {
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
    const { candidates, target, mode } = this.parseInput(input);
    const arr = [...(candidates || [2, 3, 6, 7])].sort((a, b) => a - b);
    const t = target || 7;
    const result = [];
    
    steps.push(this.createStep({
      message: `Combination Sum: Find combinations from [${arr.join(', ')}] that sum to ${t}`,
      messageType: 'info',
      description: 'Elements can be used multiple times. Backtrack with pruning when sum > target.'
    }));
    
    const backtrack = (start, current, sum) => {
      if (sum === t) {
        result.push([...current]);
        steps.push(this.createStep({
          message: `Found: [${current.join(', ')}] = ${t}`,
          messageType: 'success',
          variables: { current: [...current], sum }
        }));
        return;
      }
      
      if (sum > t) {
        steps.push(this.createStep({
          message: `Sum ${sum} > ${t}, prune this branch`,
          messageType: 'warning',
          variables: { current: [...current], sum }
        }));
        return;
      }
      
      for (let i = start; i < arr.length; i++) {
        const val = arr[i];
        
        steps.push(this.createStep({
          message: `Try adding ${val} (index ${i})`,
          messageType: 'info',
          variables: { current: [...current], sum: sum + val, i }
        }));
        
        current.push(val);
        backtrack(i, current, sum + val); // i not i+1 because reuse allowed
        current.pop();
        
        steps.push(this.createStep({
          message: `Backtrack: remove ${val}`,
          messageType: 'info',
          variables: { current: [...current] }
        }));
      }
    };
    
    backtrack(0, [], 0);
    
    steps.push(this.createStep({
      message: `All combinations: ${result.map(r => `[${r.join(', ')}]`).join(', ')}`,
      messageType: 'success',
      highlights: ['complete']
    }));
    
    return steps;
  }
  
  parseInput(input) {
    if (Array.isArray(input)) return { candidates: input, target: 7 };
    if (typeof input === 'object') return { 
      candidates: input.candidates || [2, 3, 6, 7],
      target: input.target || 7,
      mode: input.mode || 'combinationSum'
    };
    return { candidates: [2, 3, 6, 7], target: 7 };
  }
}

const combinationSumGenerator = new CombinationSumGenerator();

export function generateCombinationSumSteps(input) {
  return combinationSumGenerator.generate(input);
}

export { CombinationSumGenerator };
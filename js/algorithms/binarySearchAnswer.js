/**
 * Binary Search on Answer Step Generator
 * Optimization problems: find min/max value satisfying a condition
 */

class BinarySearchAnswerGenerator {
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
    const { array, mode, k } = this.parseInput(input);
    
    if (mode === 'splitArray') {
      return this.demoSplitArray(array, k, steps);
    } else if (mode === 'paintersPartition') {
      return this.demoPaintersPartition(array, k, steps);
    } else if (mode === 'bookAllocation') {
      return this.demoBookAllocation(array, k, steps);
    } else if (mode === 'minDays') {
      return this.demoMinDays(array, k, steps);
    } else {
      return this.demoSplitArray(array, k, steps);
    }
  }
  
  parseInput(input) {
    if (Array.isArray(input)) return { array: input, k: 3, mode: 'splitArray' };
    if (typeof input === 'object') return { 
      array: input.array || [7, 2, 5, 10, 8], 
      k: input.k || 2,
      mode: input.mode || 'splitArray'
    };
    return { array: [7, 2, 5, 10, 8], k: 2, mode: 'splitArray' };
  }
  
  demoSplitArray(arr, k, steps) {
    steps.push(this.createStep({
      message: `Split Array Largest Sum: Split [${arr.join(', ')}] into ${k} subarrays, minimize max sum`,
      messageType: 'info',
      description: 'Binary search on answer: search space = [max(arr), sum(arr)]. Check if mid is feasible.'
    }));
    
    const canSplit = (maxSum) => {
      let count = 1, currentSum = 0;
      for (const num of arr) {
        if (currentSum + num > maxSum) {
          count++;
          currentSum = num;
        } else {
          currentSum += num;
        }
      }
      return count <= k;
    };
    
    let low = Math.max(...arr);
    let high = arr.reduce((a, b) => a + b, 0);
    let answer = high;
    
    steps.push(this.createStep({
      message: `Search space: [${low}, ${high}]`,
      messageType: 'info',
      description: `low = max element (${low}), high = total sum (${high})`
    }));
    
    let iteration = 0;
    while (low <= high) {
      iteration++;
      const mid = Math.floor((low + high) / 2);
      
      this.setVariable('low', low);
      this.setVariable('high', high);
      this.setVariable('mid', mid);
      this.setVariable('iteration', iteration);
      
      steps.push(this.createStep({
        message: `Iteration ${iteration}: mid = (${low} + ${high}) / 2 = ${mid}`,
        messageType: 'comparison',
        description: `Can we split into ${k} parts with max sum <= ${mid}?`
      }));
      
      if (canSplit(mid)) {
        answer = mid;
        steps.push(this.createStep({
          message: `Feasible! ${mid} works. Try smaller: high = ${mid - 1}`,
          messageType: 'success',
          description: `Found valid split with max sum ${mid}`
        }));
        high = mid - 1;
      } else {
        steps.push(this.createStep({
          message: `Not feasible. Need larger: low = ${mid + 1}`,
          messageType: 'info',
          description: `Cannot split into ${k} parts with max sum ${mid}`
        }));
        low = mid + 1;
      }
    }
    
    steps.push(this.createStep({
      message: `Minimum largest sum = ${answer}`,
      messageType: 'success',
      highlights: ['complete']
    }));
    
    return steps;
  }
  
  demoPaintersPartition(arr, k, steps) {
    // Same as split array but framed as painters
    return this.demoSplitArray(arr, k, steps);
  }
  
  demoBookAllocation(arr, k, steps) {
    // Same as split array but framed as books
    return this.demoSplitArray(arr, k, steps);
  }
  
  demoMinDays(arr, k, steps) {
    steps.push(this.createStep({
      message: `Minimum Days to Make ${k} Bouquets: bloom days = [${arr.join(', ')}]`,
      messageType: 'info',
      description: 'Each bouquet needs k adjacent flowers. Find min day to make m bouquets.'
    }));
    
    const canMake = (day) => {
      let bouquets = 0, flowers = 0;
      for (const bloom of arr) {
        if (bloom <= day) {
          flowers++;
          if (flowers === k) {
            bouquets++;
            flowers = 0;
          }
        } else {
          flowers = 0;
        }
      }
      return bouquets;
    };
    
    let low = Math.min(...arr);
    let high = Math.max(...arr);
    let answer = high;
    
    while (low <= high) {
      const mid = Math.floor((low + high) / 2);
      const bouquets = canMake(mid);
      
      steps.push(this.createStep({
        message: `Day ${mid}: can make ${bouquets} bouquets`,
        messageType: bouquets >= k ? 'success' : 'info'
      }));
      
      if (bouquets >= k) {
        answer = mid;
        high = mid - 1;
      } else {
        low = mid + 1;
      }
    }
    
    steps.push(this.createStep({
      message: `Minimum days = ${answer}`,
      messageType: 'success',
      highlights: ['complete']
    }));
    
    return steps;
  }
  
  setVariable(name, value) {
    // For tracking in steps
  }
}

const bsAnswerGenerator = new BinarySearchAnswerGenerator();

export function generateBinarySearchAnswerSteps(input) {
  return bsAnswerGenerator.generate(input);
}

export { BinarySearchAnswerGenerator };
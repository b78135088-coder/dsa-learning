/**
 * Longest Increasing Subsequence Step Generator
 */

class LISGenerator {
  createStep(overrides = {}) {
    return { line: null, variables: {}, data: null, pointers: {}, message: '', messageType: 'info', output: '', highlights: [], description: '', metadata: {}, ...overrides };
  }
  
  generate(input) {
    const steps = [];
    const { nums } = this.parseInput(input);
    const arr = nums || [10, 9, 2, 5, 3, 7, 101, 18];
    const n = arr.length;
    
    steps.push(this.createStep({ message: `LIS: [${arr.join(', ')}]`, messageType: 'info', description: 'dp[i] = length of LIS ending at i. O(n²) DP. Or O(n log n) with patience sorting / binary search.' }));
    
    // O(n log n) approach
    const tails = [];
    const dp = Array(n).fill(1);
    
    arr.forEach((num, i) => {
      let left = 0, right = tails.length;
      while (left < right) {
        const mid = Math.floor((left + right) / 2);
        if (tails[mid] < num) left = mid + 1;
        else right = mid;
      }
      if (left === tails.length) tails.push(num);
      else tails[left] = num;
      dp[i] = left + 1;
      steps.push(this.createStep({ message: `${num}: pos=${left}, tails=[${tails.join(', ')}], LIS ending here=${dp[i]}`, messageType: 'success' }));
    });
    
    steps.push(this.createStep({ message: `LIS length = ${tails.length}`, messageType: 'success', highlights: ['complete'] }));
    return steps;
  }
  
  parseInput(input) { return { nums: input?.nums || [10, 9, 2, 5, 3, 7, 101, 18] }; }
}

export function generateLISSteps(input) { return new LISGenerator().generate(input); }
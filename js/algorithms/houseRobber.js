/**
 * House Robber Step Generator
 */

class HouseRobberGenerator {
  createStep(overrides = {}) {
    return { line: null, variables: {}, data: null, pointers: {}, message: '', messageType: 'info', output: '', highlights: [], description: '', metadata: {}, ...overrides };
  }
  
  generate(input) {
    const steps = [];
    const { nums } = this.parseInput(input);
    const arr = nums || [2, 7, 9, 3, 1];
    
    steps.push(this.createStep({ message: `House Robber: [${arr.join(', ')}]`, messageType: 'info', description: 'Cannot rob adjacent houses. dp[i] = max(dp[i-1], dp[i-2] + nums[i])' }));
    
    if (arr.length === 0) return steps;
    if (arr.length === 1) {
      steps.push(this.createStep({ message: `Only one house: ${arr[0]}`, messageType: 'success', highlights: ['complete'] }));
      return steps;
    }
    
    const dp = [arr[0], Math.max(arr[0], arr[1])];
    steps.push(this.createStep({ message: `dp[0] = ${dp[0]}, dp[1] = max(${arr[0]}, ${arr[1]}) = ${dp[1]}`, messageType: 'info' }));
    
    for (let i = 2; i < arr.length; i++) {
      dp[i] = Math.max(dp[i-1], dp[i-2] + arr[i]);
      steps.push(this.createStep({ message: `dp[${i}] = max(dp[${i-1}]=${dp[i-1]}, dp[${i-2}]+${arr[i]}=${dp[i-2]+arr[i]}) = ${dp[i]}`, messageType: 'success' }));
    }
    
    steps.push(this.createStep({ message: `Max amount = ${dp[arr.length-1]}`, messageType: 'success', highlights: ['complete'] }));
    return steps;
  }
  
  parseInput(input) { return { nums: input?.nums || [2, 7, 9, 3, 1] }; }
}

export function generateHouseRobberSteps(input) { return new HouseRobberGenerator().generate(input); }
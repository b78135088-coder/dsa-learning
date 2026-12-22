/**
 * Climbing Stairs Step Generator
 */

class ClimbingStairsGenerator {
  createStep(overrides = {}) {
    return { line: null, variables: {}, data: null, pointers: {}, message: '', messageType: 'info', output: '', highlights: [], description: '', metadata: {}, ...overrides };
  }
  
  generate(input) {
    const steps = [];
    const { n } = this.parseInput(input);
    const target = n || 5;
    
    steps.push(this.createStep({ message: `Climbing Stairs: ${target} steps, 1 or 2 steps at a time`, messageType: 'info', description: 'dp[i] = dp[i-1] + dp[i-2]. Same as Fibonacci!' }));
    
    const dp = [0, 1, 2];
    for (let i = 3; i <= target; i++) {
      dp[i] = dp[i-1] + dp[i-2];
      steps.push(this.createStep({ message: `dp[${i}] = dp[${i-1}] + dp[${i-2}] = ${dp[i-1]} + ${dp[i-2]} = ${dp[i]}`, messageType: 'success' }));
    }
    
    steps.push(this.createStep({ message: `Ways to climb ${target} steps = ${dp[target]}`, messageType: 'success', highlights: ['complete'] }));
    return steps;
  }
  
  parseInput(input) { return { n: input?.n || 5 }; }
}

export function generateClimbingStairsSteps(input) { return new ClimbingStairsGenerator().generate(input); }
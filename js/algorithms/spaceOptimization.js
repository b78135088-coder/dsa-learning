/**
 * Space Optimization Step Generator
 */

class SpaceOptimizationGenerator {
  createStep(overrides = {}) {
    return { line: null, variables: {}, data: null, pointers: {}, message: '', messageType: 'info', output: '', highlights: [], description: '', metadata: {}, ...overrides };
  }
  
  generate(input) {
    const steps = [];
    
    steps.push(this.createStep({ message: `Space Optimization: O(n) → O(1) or O(mn) → O(n)`, messageType: 'info', description: 'If dp[i] only depends on previous row/column, we can use rolling arrays or variables.' }));
    
    // Fibonacci: O(n) → O(1)
    steps.push(this.createStep({ message: `Fibonacci: dp[i] = dp[i-1] + dp[i-2]`, messageType: 'info' }));
    let a = 0, b = 1;
    for (let i = 2; i <= 10; i++) {
      const c = a + b;
      a = b; b = c;
      steps.push(this.createStep({ message: `F(${i}) = ${b}`, messageType: 'success' }));
    }
    
    // Grid paths: O(mn) → O(n)
    steps.push(this.createStep({ message: `Grid paths: dp[j] = dp[j] + dp[j-1] (rolling 1D array)`, messageType: 'info' }));
    const m = 3, n = 3;
    const dp = Array(n).fill(1);
    for (let i = 1; i < m; i++) {
      for (let j = 1; j < n; j++) {
        dp[j] += dp[j-1];
        steps.push(this.createStep({ message: `Row ${i}: dp[${j}] = ${dp[j]}`, messageType: 'success' }));
      }
    }
    steps.push(this.createStep({ message: `Space: O(mn) → O(min(m,n))`, messageType: 'success', highlights: ['complete'] }));
    return steps;
  }
}

export function generateSpaceOptimizationSteps(input) { return new SpaceOptimizationGenerator().generate(input); }
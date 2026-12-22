/**
 * DP Fundamentals Step Generator
 */

class DPBasicsGenerator {
  createStep(overrides = {}) {
    return { line: null, variables: {}, data: null, pointers: {}, message: '', messageType: 'info', output: '', highlights: [], description: '', metadata: {}, ...overrides };
  }
  
  generate(input) {
    const steps = [];
    
    steps.push(this.createStep({ message: `Dynamic Programming Fundamentals`, messageType: 'info', description: 'Two key properties: 1) Optimal Substructure - optimal solution contains optimal solutions to subproblems. 2) Overlapping Subproblems - same subproblems solved repeatedly.' }));
    
    steps.push(this.createStep({ message: `Fibonacci: F(n) = F(n-1) + F(n-2)`, messageType: 'info' }));
    
    // Naive recursion
    steps.push(this.createStep({ message: `Naive Recursion: F(5) calls F(4) and F(3)... many repeated calls`, messageType: 'warning' }));
    
    // Memoization
    steps.push(this.createStep({ message: `Memoization (Top-Down): Cache results`, messageType: 'info' }));
    const memo = {};
    const fibMemo = (n) => {
      if (n <= 1) return n;
      if (memo[n]) return memo[n];
      memo[n] = fibMemo(n-1) + fibMemo(n-2);
      steps.push(this.createStep({ message: `F(${n}) = ${memo[n]} (cached)`, messageType: 'success' }));
      return memo[n];
    };
    fibMemo(5);
    
    // Tabulation
    steps.push(this.createStep({ message: `Tabulation (Bottom-Up): Fill table iteratively`, messageType: 'info' }));
    const dp = [0, 1];
    for (let i = 2; i <= 5; i++) {
      dp[i] = dp[i-1] + dp[i-2];
      steps.push(this.createStep({ message: `dp[${i}] = ${dp[i]}`, messageType: 'success' }));
    }
    
    steps.push(this.createStep({ message: `F(5) = ${dp[5]}`, messageType: 'success', highlights: ['complete'] }));
    return steps;
  }
}

export function generateDPBasicsSteps(input) { return new DPBasicsGenerator().generate(input); }
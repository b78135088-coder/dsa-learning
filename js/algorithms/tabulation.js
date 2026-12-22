/**
 * Tabulation (Bottom-Up DP) Step Generator
 */

class TabulationGenerator {
  createStep(overrides = {}) {
    return { line: null, variables: {}, data: null, pointers: {}, message: '', messageType: 'info', output: '', highlights: [], description: '', metadata: {}, ...overrides };
  }
  
  generate(input) {
    const steps = [];
    
    steps.push(this.createStep({ message: `Tabulation (Bottom-Up DP)`, messageType: 'info', description: 'Fill DP table iteratively from base cases up to target. No recursion, no cache misses.' }));
    
    // Example: Grid paths with tabulation
    const m = 3, n = 3;
    const dp = Array(m).fill().map(() => Array(n).fill(0));
    dp[0][0] = 1;
    
    steps.push(this.createStep({ message: `Initialize dp[0][0] = 1`, messageType: 'info' }));
    
    for (let i = 0; i < m; i++) {
      for (let j = 0; j < n; j++) {
        if (i === 0 && j === 0) continue;
        const fromTop = i > 0 ? dp[i-1][j] : 0;
        const fromLeft = j > 0 ? dp[i][j-1] : 0;
        dp[i][j] = fromTop + fromLeft;
        steps.push(this.createStep({ message: `dp[${i}][${j}] = ${fromTop} + ${fromLeft} = ${dp[i][j]}`, messageType: 'success' }));
      }
    }
    
    steps.push(this.createStep({ message: `Paths to (${m-1},${n-1}) = ${dp[m-1][n-1]}`, messageType: 'success', highlights: ['complete'] }));
    return steps;
  }
}

export function generateTabulationSteps(input) { return new TabulationGenerator().generate(input); }
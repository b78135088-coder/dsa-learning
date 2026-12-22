/**
 * Grid DP Step Generator
 */

class GridDPGenerator {
  createStep(overrides = {}) {
    return { line: null, variables: {}, data: null, pointers: {}, message: '', messageType: 'info', output: '', highlights: [], description: '', metadata: {}, ...overrides };
  }
  
  generate(input) {
    const steps = [];
    const { grid, mode } = this.parseInput(input);
    const g = grid || [[1,3,1],[1,5,1],[4,2,1]];
    
    if (mode === 'uniquePaths') {
      return this.demoUniquePaths(g, steps);
    }
    return this.demoMinPathSum(g, steps);
  }
  
  parseInput(input) { return { grid: input?.grid || [[1,3,1],[1,5,1],[4,2,1]], mode: input?.mode || 'minPathSum' }; }
  
  demoMinPathSum(grid, steps) {
    const m = grid.length, n = grid[0].length;
    const dp = grid.map(row => [...row]);
    
    steps.push(this.createStep({ message: `Min Path Sum in ${m}x${n} grid`, messageType: 'info', description: 'dp[i][j] = min(dp[i-1][j], dp[i][j-1]) + grid[i][j]. Only right/down moves.' }));
    
    for (let i = 1; i < m; i++) { dp[i][0] += dp[i-1][0]; }
    for (let j = 1; j < n; j++) { dp[0][j] += dp[0][j-1]; }
    
    for (let i = 1; i < m; i++) {
      for (let j = 1; j < n; j++) {
        dp[i][j] += Math.min(dp[i-1][j], dp[i][j-1]);
        steps.push(this.createStep({ message: `dp[${i}][${j}] = ${grid[i][j]} + min(${dp[i-1][j]}, ${dp[i][j-1]}) = ${dp[i][j]}`, messageType: 'success' }));
      }
    }
    
    steps.push(this.createStep({ message: `Min path sum = ${dp[m-1][n-1]}`, messageType: 'success', highlights: ['complete'] }));
    return steps;
  }
  
  demoUniquePaths(grid, steps) {
    const m = grid.length, n = grid[0].length;
    const dp = Array(m).fill().map(() => Array(n).fill(1));
    
    steps.push(this.createStep({ message: `Unique Paths in ${m}x${n} grid`, messageType: 'info', description: 'dp[i][j] = dp[i-1][j] + dp[i][j-1]. First row/col = 1.' }));
    
    for (let i = 1; i < m; i++) {
      for (let j = 1; j < n; j++) {
        dp[i][j] = dp[i-1][j] + dp[i][j-1];
        steps.push(this.createStep({ message: `dp[${i}][${j}] = ${dp[i-1][j]} + ${dp[i][j-1]} = ${dp[i][j]}`, messageType: 'success' }));
      }
    }
    
    steps.push(this.createStep({ message: `Unique paths = ${dp[m-1][n-1]}`, messageType: 'success', highlights: ['complete'] }));
    return steps;
  }
}

export function generateGridDPSteps(input) { return new GridDPGenerator().generate(input); }
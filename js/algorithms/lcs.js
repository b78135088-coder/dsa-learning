/**
 * Longest Common Subsequence Step Generator
 */

class LCSGenerator {
  createStep(overrides = {}) {
    return { line: null, variables: {}, data: null, pointers: {}, message: '', messageType: 'info', output: '', highlights: [], description: '', metadata: {}, ...overrides };
  }
  
  generate(input) {
    const steps = [];
    const { text1, text2 } = this.parseInput(input);
    const s1 = text1 || "ABCBDAB";
    const s2 = text2 || "BDCABA";
    const m = s1.length, n = s2.length;
    
    steps.push(this.createStep({ message: `LCS: "${s1}" vs "${s2}"`, messageType: 'info', description: 'dp[i][j] = LCS of s1[0..i-1] and s2[0..j-1]. If match: dp[i-1][j-1]+1. Else max(dp[i-1][j], dp[i][j-1]).' }));
    
    const dp = Array(m+1).fill().map(() => Array(n+1).fill(0));
    
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        if (s1[i-1] === s2[j-1]) {
          dp[i][j] = dp[i-1][j-1] + 1;
          steps.push(this.createStep({ message: `Match '${s1[i-1]}': dp[${i}][${j}] = dp[${i-1}][${j-1}] + 1 = ${dp[i][j]}`, messageType: 'success' }));
        } else {
          dp[i][j] = Math.max(dp[i-1][j], dp[i][j-1]);
          steps.push(this.createStep({ message: `No match: dp[${i}][${j}] = max(${dp[i-1][j]}, ${dp[i][j-1]}) = ${dp[i][j]}`, messageType: 'info' }));
        }
      }
    }
    
    // Reconstruct LCS
    let i = m, j = n, lcs = '';
    while (i > 0 && j > 0) {
      if (s1[i-1] === s2[j-1]) { lcs = s1[i-1] + lcs; i--; j--; }
      else if (dp[i-1][j] > dp[i][j-1]) i--;
      else j--;
    }
    
    steps.push(this.createStep({ message: `LCS length = ${dp[m][n]}, LCS = "${lcs}"`, messageType: 'success', highlights: ['complete'] }));
    return steps;
  }
  
  parseInput(input) { return { text1: input?.text1 || "ABCBDAB", text2: input?.text2 || "BDCABA" }; }
}

export function generateLCSSteps(input) { return new LCSGenerator().generate(input); }
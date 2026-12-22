/**
 * 0/1 Knapsack Step Generator
 */

class KnapsackGenerator {
  createStep(overrides = {}) {
    return { line: null, variables: {}, data: null, pointers: {}, message: '', messageType: 'info', output: '', highlights: [], description: '', metadata: {}, ...overrides };
  }
  
  generate(input) {
    const steps = [];
    const { weights, values, capacity } = this.parseInput(input);
    const wt = weights || [1, 3, 4, 5];
    const val = values || [1, 4, 5, 7];
    const W = capacity || 7;
    const n = wt.length;
    
    steps.push(this.createStep({ message: `0/1 Knapsack: capacity=${W}, items=${n}`, messageType: 'info', description: 'dp[i][w] = max value using first i items with weight limit w. Each item: take or skip.' }));
    
    const dp = Array(n+1).fill().map(() => Array(W+1).fill(0));
    
    for (let i = 1; i <= n; i++) {
      for (let w = 0; w <= W; w++) {
        if (wt[i-1] <= w) {
          const take = val[i-1] + dp[i-1][w - wt[i-1]];
          const skip = dp[i-1][w];
          dp[i][w] = Math.max(take, skip);
          if (take > skip) {
            steps.push(this.createStep({ message: `Item ${i} (w=${wt[i-1]}, v=${val[i-1]}): TAKE at w=${w} → ${take}`, messageType: 'success' }));
          } else {
            steps.push(this.createStep({ message: `Item ${i}: SKIP at w=${w} → ${skip}`, messageType: 'info' }));
          }
        } else {
          dp[i][w] = dp[i-1][w];
        }
      }
    }
    
    steps.push(this.createStep({ message: `Max value = ${dp[n][W]}`, messageType: 'success', highlights: ['complete'] }));
    return steps;
  }
  
  parseInput(input) { return { weights: input?.weights || [1, 3, 4, 5], values: input?.values || [1, 4, 5, 7], capacity: input?.capacity || 7 }; }
}

export function generateKnapsackSteps(input) { return new KnapsackGenerator().generate(input); }
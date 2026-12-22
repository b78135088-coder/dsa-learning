/**
 * Coin Change Step Generator
 */

class CoinChangeGenerator {
  createStep(overrides = {}) {
    return { line: null, variables: {}, data: null, pointers: {}, message: '', messageType: 'info', output: '', highlights: [], description: '', metadata: {}, ...overrides };
  }
  
  generate(input) {
    const steps = [];
    const { coins, amount } = this.parseInput(input);
    const c = coins || [1, 2, 5];
    const amt = amount || 11;
    
    steps.push(this.createStep({ message: `Coin Change: coins=[${c.join(', ')}], amount=${amt}`, messageType: 'info', description: 'dp[i] = min coins for amount i. dp[i] = min(dp[i], dp[i-coin] + 1) for each coin.' }));
    
    const dp = Array(amt + 1).fill(Infinity);
    dp[0] = 0;
    
    for (let i = 1; i <= amt; i++) {
      for (const coin of c) {
        if (coin <= i && dp[i - coin] !== Infinity) {
          const candidate = dp[i - coin] + 1;
          if (candidate < dp[i]) {
            dp[i] = candidate;
            steps.push(this.createStep({ message: `dp[${i}] = min(dp[${i}], dp[${i-coin}]+1) = ${dp[i]} (using ${coin})`, messageType: 'success' }));
          }
        }
      }
    }
    
    const ans = dp[amt] === Infinity ? -1 : dp[amt];
    steps.push(this.createStep({ message: `Min coins for ${amt} = ${ans}`, messageType: ans === -1 ? 'danger' : 'success', highlights: ['complete'] }));
    return steps;
  }
  
  parseInput(input) { return { coins: input?.coins || [1, 2, 5], amount: input?.amount || 11 }; }
}

export function generateCoinChangeSteps(input) { return new CoinChangeGenerator().generate(input); }
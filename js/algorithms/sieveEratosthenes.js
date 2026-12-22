/**
 * Sieve of Eratosthenes Step Generator
 */

import { ArrayStepGenerator } from '../player.js';

class SieveGenerator extends ArrayStepGenerator {
  generate(input) {
    this.init(input);
    const steps = [];
    const n = this.parseInput(input);
    
    if (n < 2) {
      steps.push(this.snapshot({
        message: `n = ${n} < 2. No primes exist.`,
        messageType: 'warning'
      }));
      return steps;
    }
    
    // Initialize boolean array
    this.array = new Array(n + 1).fill(true);
    this.array[0] = false;
    this.array[1] = false;
    
    steps.push(this.snapshot({
      message: `Sieve of Eratosthenes: Find all primes up to ${n}`,
      messageType: 'info',
      description: 'Create boolean array [0..n], mark 0,1 as non-prime. Cross out multiples of each prime.'
    }));
    
    steps.push(this.snapshot({
      message: `Initialize: all numbers 2..${n} marked as potential primes`,
      messageType: 'info',
      description: `Array: [${this.array.map((v, i) => v ? i : 'x').join(', ')}]`
    }));
    
    const limit = Math.floor(Math.sqrt(n));
    this.setVariable('limit', limit);
    
    for (let p = 2; p <= limit; p++) {
      if (this.array[p]) {
        this.setVariable('p', p);
        this.setPointer('p', p, 'prime');
        
        steps.push(this.snapshot({
          message: `Prime found: ${p}. Cross out multiples starting from ${p}*${p}=${p*p}`,
          messageType: 'info',
          description: `Start from p² because smaller multiples were already crossed by smaller primes`
        }));
        
        for (let multiple = p * p; multiple <= n; multiple += p) {
          if (this.array[multiple]) {
            this.array[multiple] = false;
            this.setPointer('crossing', multiple, 'cross');
            
            steps.push(this.snapshot({
              message: `Cross out ${multiple} (${p} × ${multiple/p})`,
              messageType: 'warning',
              description: `Mark ${multiple} as composite`
            }));
          }
        }
        
        this.clearPointer('crossing');
      } else {
        steps.push(this.snapshot({
          message: `${p} is already crossed out (not prime). Skip.`,
          messageType: 'info',
          description: `${p} was marked composite by a smaller prime`
        }));
      }
      
      this.clearPointer('p');
    }
    
    // Collect primes
    const primes = [];
    for (let i = 2; i <= n; i++) {
      if (this.array[i]) primes.push(i);
    }
    
    this.setVariable('primeCount', primes.length);
    this.setVariable('primes', primes);
    
    steps.push(this.snapshot({
      message: `Done! Found ${primes.length} primes up to ${n}: [${primes.join(', ')}]`,
      messageType: 'success',
      description: 'All unmarked numbers are prime',
      highlights: ['complete']
    }));
    
    steps[steps.length - 1].metadata = {
      timeComplexity: 'O(n log log n)',
      spaceComplexity: 'O(n)',
      primesFound: primes.length
    };
    
    return steps;
  }
  
  parseInput(input) {
    if (typeof input === 'number') return input;
    if (Array.isArray(input) && input.length > 0) return input[0];
    if (typeof input === 'object' && input.n) return input.n;
    return 30;
  }
}

const sieveGenerator = new SieveGenerator();

export function generateSieveSteps(input) {
  return sieveGenerator.generate(input);
}

export { SieveGenerator };
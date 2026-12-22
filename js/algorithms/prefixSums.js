/**
 * Prefix Sums Step Generator
 * Build prefix array, then answer range sum queries in O(1)
 */

import { ArrayStepGenerator } from '../player.js';

class PrefixSumsGenerator extends ArrayStepGenerator {
  generate(input) {
    this.init(input);
    const steps = [];
    const { array, queries } = this.parseInput(input);
    this.array = array;
    const n = array.length;
    
    steps.push(this.snapshot({
      message: `Prefix Sums: Build prefix array for O(1) range queries`,
      messageType: 'info',
      description: 'prefix[i] = sum of arr[0..i-1]. Range sum [l,r] = prefix[r+1] - prefix[l]'
    }));
    
    // Build prefix array
    const prefix = new Array(n + 1).fill(0);
    this.setVariable('prefix', prefix);
    
    steps.push(this.snapshot({
      message: `Build prefix array of size ${n + 1}`,
      messageType: 'info',
      description: 'prefix[0] = 0. For i from 1 to n: prefix[i] = prefix[i-1] + arr[i-1]'
    }));
    
    for (let i = 1; i <= n; i++) {
      prefix[i] = prefix[i - 1] + array[i - 1];
      this.setVariable('prefix', [...prefix]);
      this.setVariable('i', i);
      this.setPointer('i', i, 'building');
      
      steps.push(this.snapshot({
        message: `prefix[${i}] = prefix[${i-1}] + arr[${i-1}] = ${prefix[i-1]} + ${array[i-1]} = ${prefix[i]}`,
        messageType: 'info',
        description: `Running sum after including element at index ${i-1}`
      }));
    }
    
    steps.push(this.snapshot({
      message: `Prefix array built: [${prefix.join(', ')}]`,
      messageType: 'success',
      description: `prefix[i] contains sum of first i elements (indices 0 to i-1)`
    }));
    
    // Answer queries
    if (queries && queries.length > 0) {
      steps.push(this.snapshot({
        message: `Answering ${queries.length} range sum queries`,
        messageType: 'info',
        description: 'Query [l, r] = prefix[r+1] - prefix[l]'
      }));
      
      queries.forEach((q, qi) => {
        const l = q[0], r = q[1];
        const sum = prefix[r + 1] - prefix[l];
        
        this.setPointer('l', l, 'left');
        this.setPointer('r', r, 'right');
        this.setVariable('query', [l, r]);
        
        steps.push(this.snapshot({
          message: `Query ${qi + 1}: sum[${l}..${r}] = prefix[${r+1}] - prefix[${l}] = ${prefix[r+1]} - ${prefix[l]} = ${sum}`,
          messageType: 'success',
          description: `Range sum from index ${l} to ${r} inclusive`
        }));
        
        this.clearPointer('l');
        this.clearPointer('r');
      });
    }
    
    // Demo: total sum
    steps.push(this.snapshot({
      message: `Total array sum = prefix[${n}] = ${prefix[n]}`,
      messageType: 'info',
      description: 'Sum of all elements is prefix[n]'
    }));
    
    steps[steps.length - 1].metadata = {
      timeComplexity: 'O(n) build, O(1) per query',
      spaceComplexity: 'O(n)',
      useCase: 'Range sum queries, subarray sum problems'
    };
    
    return steps;
  }
  
  parseInput(input) {
    if (Array.isArray(input) && input.length > 0 && Array.isArray(input[0])) {
      return { array: input[0], queries: input[1] };
    }
    if (typeof input === 'object') {
      return { 
        array: input.array || [2, 4, 6, 8, 10], 
        queries: input.queries || [[1, 3], [0, 4], [2, 2]] 
      };
    }
    return { 
      array: [2, 4, 6, 8, 10], 
      queries: [[1, 3], [0, 4], [2, 2]] 
    };
  }
}

const prefixSumsGenerator = new PrefixSumsGenerator();

export function generatePrefixSumsSteps(input) {
  return prefixSumsGenerator.generate(input);
}

export { PrefixSumsGenerator };
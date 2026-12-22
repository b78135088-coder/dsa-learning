/**
 * Prefix Sums with Hash Map Step Generator
 * Subarray sum problems, Two Sum variant
 */

class PrefixSumMapGenerator {
  createStep(overrides = {}) {
    return { line: null, variables: {}, data: null, pointers: {}, message: '', messageType: 'info', output: '', highlights: [], description: '', metadata: {}, ...overrides };
  }
  
  generate(input) {
    const steps = [];
    const { array, target, mode } = this.parseInput(input);
    const arr = array || [1, 1, 1];
    const k = target || 2;
    
    if (mode === 'subarraySumK') {
      return this.demoSubarraySumK(arr, k, steps);
    } else {
      return this.demoPrefixSumMap(arr, steps);
    }
  }
  
  parseInput(input) {
    if (Array.isArray(input)) return { array: input, target: 2 };
    if (typeof input === 'object') return { 
      array: input.array || [1, 1, 1], 
      target: input.target || 2,
      mode: input.mode || 'subarraySumK'
    };
    return { array: [1, 1, 1], target: 2 };
  }
  
  demoSubarraySumK(arr, k, steps) {
    steps.push(this.createStep({
      message: `Subarray Sum Equals K: Find count of subarrays summing to ${k}`,
      messageType: 'info',
      description: 'Prefix sum + hash map. If prefix[j] - prefix[i] = k, then subarray(i,j) sums to k.'
    }));
    
    const map = new Map();
    map.set(0, 1);
    let prefix = 0, count = 0;
    
    steps.push(this.createStep({ message: `Initialize: map = {0: 1}, prefix = 0`, messageType: 'info' }));
    
    for (let i = 0; i < arr.length; i++) {
      prefix += arr[i];
      steps.push(this.createStep({ message: `i=${i}: prefix = ${prefix}`, messageType: 'info' }));
      
      const need = prefix - k;
      if (map.has(need)) {
        count += map.get(need);
        steps.push(this.createStep({ message: `Need ${need} found ${map.get(need)} times → count += ${map.get(need)} = ${count}`, messageType: 'success' }));
      }
      
      map.set(prefix, (map.get(prefix) || 0) + 1);
      steps.push(this.createStep({ message: `Map now has prefix ${prefix}: ${map.get(prefix)}`, messageType: 'info' }));
    }
    
    steps.push(this.createStep({ message: `Total subarrays with sum ${k}: ${count}`, messageType: 'success', highlights: ['complete'] }));
    return steps;
  }
  
  demoPrefixSumMap(arr, steps) {
    return this.demoSubarraySumK(arr, 2, steps);
  }
  
  createStep(overrides = {}) {
    return { line: null, variables: {}, data: null, pointers: {}, message: '', messageType: 'info', output: '', highlights: [], description: '', metadata: {}, ...overrides };
  }
}

const prefixSumMapGenerator = new PrefixSumMapGenerator();

export function generatePrefixSumMapSteps(input) {
  return prefixSumMapGenerator.generate(input);
}

export { PrefixSumMapGenerator };
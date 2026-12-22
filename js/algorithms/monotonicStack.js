/**
 * Monotonic Stack Step Generator
 * Next greater/smaller element
 */

class MonotonicStackGenerator {
  createStep(overrides = {}) {
    return { line: null, variables: {}, data: null, pointers: {}, message: '', messageType: 'info', output: '', highlights: [], description: '', metadata: {}, ...overrides };
  }
  
  generate(input) {
    const steps = [];
    const { array, mode } = this.parseInput(input);
    const arr = array || [2, 1, 4, 3];
    const n = arr.length;
    const result = new Array(n).fill(-1);
    const stack = []; // indices
    
    steps.push(this.createStep({
      message: `Monotonic Decreasing Stack: Next Greater Element`,
      messageType: 'info',
      description: 'Stack maintains decreasing order. For each element, pop smaller - they found NGE.'
    }));
    
    for (let i = 0; i < n; i++) {
      steps.push(this.createStep({ message: `Index ${i}: value = ${arr[i]}`, messageType: 'info', variables: { stack: [...stack] } }));
      
      while (stack.length > 0 && arr[stack[stack.length-1]] < arr[i]) {
        const idx = stack.pop();
        result[idx] = arr[i];
        steps.push(this.createStep({ message: `arr[${idx}]=${arr[idx]} < ${arr[i]} → NGE = ${arr[i]}`, messageType: 'success', variables: { stack: [...stack] } }));
      }
      
      stack.push(i);
      steps.push(this.createStep({ message: `Push ${i} (${arr[i]}). Stack: [${stack.join(', ')}]`, messageType: 'info', variables: { stack: [...stack] } }));
    }
    
    steps.push(this.createStep({ message: `Remaining [${stack.join(', ')}] have no NGE → -1`, messageType: 'info' }));
    steps.push(this.createStep({ message: `Result: [${result.join(', ')}]`, messageType: 'success', highlights: ['complete'] }));
    return steps;
  }
  
  parseInput(input) {
    if (Array.isArray(input)) return { array: input, mode: 'nextGreater' };
    if (typeof input === 'object') return { array: input.array || [2, 1, 4, 3], mode: input.mode || 'nextGreater' };
    return { array: [2, 1, 4, 3], mode: 'nextGreater' };
  }
  
  createStep(overrides = {}) {
    return { line: null, variables: {}, data: null, pointers: {}, message: '', messageType: 'info', output: '', highlights: [], description: '', metadata: {}, ...overrides };
  }
}

const monotonicStackGenerator = new MonotonicStackGenerator();

export function generateMonotonicStackSteps(input) {
  return monotonicStackGenerator.generate(input);
}

export { MonotonicStackGenerator };
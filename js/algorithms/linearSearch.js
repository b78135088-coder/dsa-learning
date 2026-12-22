/**
 * Linear Search Step Generator
 */

import { ArrayStepGenerator } from '../player.js';

class LinearSearchGenerator extends ArrayStepGenerator {
  generate(input) {
    const { array, target } = this.parseInput(input);
    this.init(array);
    const steps = [];
    const n = array.length;
    
    steps.push(this.snapshot({
      message: `Linear Search: Find ${target} in array of length ${n}`,
      messageType: 'info',
      description: 'Check each element sequentially until found or end reached'
    }));
    
    this.setVariable('target', target);
    
    for (let i = 0; i < n; i++) {
      this.setVariable('i', i);
      this.setPointer('i', i, 'checking');
      
      steps.push(this.snapshot({
        message: `Check index ${i}: arr[${i}] = ${array[i]}`,
        messageType: 'comparison',
        description: `Is ${array[i]} == ${target}?`
      }));
      
      if (array[i] === target) {
        steps.push(this.snapshot({
          message: `Found! ${target} at index ${i}`,
          messageType: 'success',
          description: `Element found at position ${i}`,
          highlights: ['found']
        }));
        this.setVariable('found', true);
        this.setVariable('index', i);
        break;
      } else {
        steps.push(this.snapshot({
          message: `${array[i]} ≠ ${target}, continue`,
          messageType: 'info'
        }));
      }
      
      this.clearPointer('i');
    }
    
    if (!this.variables.found) {
      steps.push(this.snapshot({
        message: `Not found. ${target} does not exist in array.`,
        messageType: 'warning',
        description: 'Checked all elements, target not present',
        highlights: ['not-found']
      }));
      this.setVariable('found', false);
      this.setVariable('index', -1);
    }
    
    steps[steps.length - 1].metadata = {
      timeComplexity: 'O(n) worst, O(1) best',
      spaceComplexity: 'O(1)',
      note: 'Works on unsorted arrays'
    };
    
    return steps;
  }
  
  parseInput(input) {
    // Handle array of strings from lesson page's parseInput (e.g., ['[5', '2', '9', '1', '5', '6]', '9'])
    if (Array.isArray(input) && input.every(x => typeof x === 'string')) {
      // Try to parse as numbers
      const nums = input.map(s => parseInt(s.trim())).filter(n => !isNaN(n));
      if (nums.length >= 2) {
        return { array: nums.slice(0, -1), target: nums[nums.length - 1] };
      }
      // Try parsing first element as array
      try {
        const arr = JSON.parse(input[0]);
        if (Array.isArray(arr)) return { array: arr, target: parseInt(input[1]) || 9 };
      } catch {}
    }
    // Handle string input from custom input textarea (e.g., "[5, 2, 9, 1, 5, 6], 9")
    if (typeof input === 'string') {
      try {
        const parsed = JSON.parse(`[${input}]`);
        if (Array.isArray(parsed) && parsed.length >= 2) {
          return { array: parsed[0], target: parsed[1] };
        }
      } catch {}
      const parts = input.split(',').map(s => s.trim()).filter(s => s);
      if (parts.length >= 2) {
        const lastPart = parts.pop();
        const target = parseInt(lastPart) || lastPart;
        const arrayStr = parts.join(',');
        try {
          const array = JSON.parse(`[${arrayStr}]`);
          if (Array.isArray(array)) return { array, target };
        } catch {}
        const nums = parts.map(p => parseInt(p)).filter(n => !isNaN(n));
        if (nums.length >= 2) {
          return { array: nums.slice(0, -1), target: nums[nums.length - 1] };
        }
      }
      if (typeof input === 'object' && input !== null) {
        return { array: input.array || [5, 2, 9, 1, 5, 6], target: input.target || 9 };
      }
      if (Array.isArray(input) && input.length >= 2) {
        return { array: input[0], target: input[1] };
      }
      return { array: [5, 2, 9, 1, 5, 6], target: 9 };
    }
  }
}

const linearSearchGenerator = new LinearSearchGenerator();

export function generateLinearSearchSteps(input) {
  return linearSearchGenerator.generate(input);
}

export { LinearSearchGenerator };

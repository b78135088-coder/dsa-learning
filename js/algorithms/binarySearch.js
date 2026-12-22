/**
 * Binary Search Algorithm - Step Generator
 */

import { ArrayStepGenerator } from '../player.js';

class BinarySearchGenerator extends ArrayStepGenerator {
  generate(input) {
    this.init(input);
    const steps = [];
    const { array, target } = this.parseInput(input);
    this.array = array;
    const n = this.array.length;
    
    steps.push(this.snapshot({
      message: `Starting Binary Search for target ${target} in sorted array of length ${n}`,
      messageType: 'info',
      description: 'Binary search requires a sorted array. It repeatedly divides the search range in half.'
    }));
    
    let left = 0;
    let right = n - 1;
    this.setVariable('left', left);
    this.setVariable('right', right);
    this.setPointer('left', left, 'left');
    this.setPointer('right', right, 'right');
    
    steps.push(this.snapshot({
      message: `Initial range: left = ${left}, right = ${right}`,
      messageType: 'info',
      description: 'Search space is the entire array initially.'
    }));
    
    let iteration = 0;
    while (left <= right) {
      iteration++;
      this.setLine(10);
      const mid = Math.floor((left + right) / 2);
      this.setVariable('mid', mid);
      this.setPointer('mid', mid, 'mid');
      
      steps.push(this.snapshot({
        message: `Iteration ${iteration}: mid = (${left} + ${right}) // 2 = ${mid}`,
        messageType: 'info',
        description: 'Calculate middle index of current search range.'
      }));
      
      steps.push(this.snapshot({
        message: `Comparing arr[${mid}] (${this.array[mid]}) with target (${target})`,
        messageType: 'comparison',
        description: `Check if middle element equals, is less than, or greater than target.`,
        highlights: ['comparison']
      }));
      
      this.setLine(12);
      if (this.array[mid] === target) {
        steps.push(this.snapshot({
          message: `Found! arr[${mid}] = ${this.array[mid]} equals target ${target}`,
          messageType: 'success',
          description: `Target found at index ${mid}. Search complete.`,
          highlights: ['found']
        }));
        this.setVariable('found', true);
        this.setVariable('result', mid);
        break;
      } else if (this.array[mid] < target) {
        steps.push(this.snapshot({
          message: `${this.array[mid]} < ${target}, so target must be in right half`,
          messageType: 'info',
          description: 'Middle element is smaller than target. Discard left half including mid.'
        }));
        left = mid + 1;
        this.setVariable('left', left);
        this.clearPointer('left');
        this.setPointer('left', left, 'left');
      } else {
        steps.push(this.snapshot({
          message: `${this.array[mid]} > ${target}, so target must be in left half`,
          messageType: 'info',
          description: 'Middle element is larger than target. Discard right half including mid.'
        }));
        right = mid - 1;
        this.setVariable('right', right);
        this.clearPointer('right');
        this.setPointer('right', right, 'right');
      }
      
      this.clearPointer('mid');
      
      if (left <= right) {
        steps.push(this.snapshot({
          message: `New range: left = ${left}, right = ${right}`,
          messageType: 'info',
          description: 'Search space reduced by half. Continue searching.'
        }));
      }
    }
    
    if (left > right) {
      this.setLine(20);
      steps.push(this.snapshot({
        message: `Search range exhausted (left > right). Target ${target} not found.`,
        messageType: 'warning',
        description: 'Element does not exist in array. Return -1.',
        highlights: ['not-found']
      }));
      this.setVariable('found', false);
      this.setVariable('result', -1);
    }
    
    // Final state
    this.clearPointer('left');
    this.clearPointer('right');
    
    const lastStep = steps[steps.length - 1];
    lastStep.metadata = {
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
      requiresSorted: true
    };
    
    return steps;
  }
  
  parseInput(input) {
    if (Array.isArray(input)) {
      // Assume first element is array, second is target if two arrays
      if (input.length === 2 && Array.isArray(input[0]) && !Array.isArray(input[1])) {
        return { array: input[0], target: input[1] };
      }
      return { array: input, target: input[Math.floor(input.length / 2)] };
    }
    if (typeof input === 'object' && input.array) {
      return { array: input.array, target: input.target };
    }
    return { array: [1, 3, 5, 7, 9, 11, 13], target: 7 };
  }
}

const binarySearchGenerator = new BinarySearchGenerator();

export function generateBinarySearchSteps(input) {
  return binarySearchGenerator.generate(input);
}

export { BinarySearchGenerator };
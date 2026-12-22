/**
 * Search in Rotated Sorted Array Step Generator
 */

import { ArrayStepGenerator } from '../player.js';

class RotatedSearchGenerator extends ArrayStepGenerator {
  generate(input) {
    this.init(input);
    const steps = [];
    const { array, target } = this.parseInput(input);
    this.array = array;
    const n = array.length;
    
    steps.push(this.snapshot({
      message: `Search ${target} in rotated sorted array`,
      messageType: 'info',
      description: 'Array was sorted then rotated. One half is always sorted. Use modified binary search.'
    }));
    
    let left = 0, right = n - 1;
    
    while (left <= right) {
      const mid = Math.floor((left + right) / 2);
      this.setVariable('mid', mid);
      this.setPointer('left', left, 'left');
      this.setPointer('mid', mid, 'mid');
      this.setPointer('right', right, 'right');
      
      steps.push(this.snapshot({
        message: `Range [${left}..${right}], mid = ${mid}, arr[${mid}] = ${this.array[mid]}`,
        messageType: 'comparison',
        description: `Check if target ${target} found or which half is sorted`
      }));
      
      if (this.array[mid] === target) {
        steps.push(this.snapshot({
          message: `Found! arr[${mid}] = ${target}`,
          messageType: 'success',
          highlights: ['found']
        }));
        this.setVariable('found', true);
        this.setVariable('index', mid);
        break;
      }
      
      // Determine which half is sorted
      if (this.array[left] <= this.array[mid]) {
        // Left half is sorted
        steps.push(this.snapshot({
          message: `Left half [${left}..${mid}] is sorted (${this.array[left]} <= ${this.array[mid]})`,
          messageType: 'info'
        }));
        
        if (this.array[left] <= target && target < this.array[mid]) {
          steps.push(this.snapshot({
            message: `Target ${target} in [${this.array[left]}..${this.array[mid]}), search left`,
            messageType: 'info'
          }));
          right = mid - 1;
        } else {
          steps.push(this.snapshot({
            message: `Target not in left sorted half, search right`,
            messageType: 'info'
          }));
          left = mid + 1;
        }
      } else {
        // Right half is sorted
        steps.push(this.snapshot({
          message: `Right half [${mid}..${right}] is sorted (${this.array[mid]} <= ${this.array[right]})`,
          messageType: 'info'
        }));
        
        if (this.array[mid] < target && target <= this.array[right]) {
          steps.push(this.snapshot({
            message: `Target ${target} in (${this.array[mid]}..${this.array[right]}], search right`,
            messageType: 'info'
          }));
          left = mid + 1;
        } else {
          steps.push(this.snapshot({
            message: `Target not in right sorted half, search left`,
            messageType: 'info'
          }));
          right = mid - 1;
        }
      }
      
      this.clearPointer('mid');
    }
    
    if (left > right) {
      steps.push(this.snapshot({
        message: `Not found. ${target} does not exist in array.`,
        messageType: 'warning',
        highlights: ['not-found']
      }));
      this.setVariable('found', false);
      this.setVariable('index', -1);
    }
    
    steps[steps.length - 1].metadata = {
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
      note: 'Works because one half is always sorted'
    };
    
    return steps;
  }
  
  parseInput(input) {
    if (Array.isArray(input) && input.length >= 2) {
      return { array: input[0], target: input[1] };
    }
    if (typeof input === 'object') return { 
      array: input.array || [4, 5, 6, 7, 0, 1, 2], 
      target: input.target || 0 
    };
    return { array: [4, 5, 6, 7, 0, 1, 2], target: 0 };
  }
}

const rotatedSearchGenerator = new RotatedSearchGenerator();

export function generateRotatedSearchSteps(input) {
  return rotatedSearchGenerator.generate(input);
}

export { RotatedSearchGenerator };
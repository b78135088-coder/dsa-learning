/**
 * Lower/Upper Bounds & First/Last Occurrence Step Generator
 */

import { ArrayStepGenerator } from '../player.js';

class BoundsGenerator extends ArrayStepGenerator {
  generate(input) {
    this.init(input);
    const steps = [];
    const { array, target, mode } = this.parseInput(input);
    this.array = array;
    const n = array.length;
    
    if (mode === 'lowerBound') return this.demoLowerBound(target, steps);
    if (mode === 'upperBound') return this.demoUpperBound(target, steps);
    if (mode === 'firstLast') return this.demoFirstLast(target, steps);
    return this.demoAll(target, steps);
  }
  
  parseInput(input) {
    if (Array.isArray(input)) return { array: input, target: 5, mode: 'all' };
    if (typeof input === 'object') return { 
      array: input.array || [1, 2, 4, 4, 4, 5, 6], 
      target: input.target || 4,
      mode: input.mode || 'all'
    };
    return { array: [1, 2, 4, 4, 4, 5, 6], target: 4, mode: 'all' };
  }
  
  demoLowerBound(target, steps) {
    steps.push(this.snapshot({
      message: `Lower Bound: First index where arr[i] >= ${target}`,
      messageType: 'info',
      description: 'Binary search variant. If target exists, returns first occurrence. If not, returns insertion point.'
    }));
    
    let left = 0, right = this.array.length;
    let ans = this.array.length;
    
    while (left < right) {
      const mid = Math.floor((left + right) / 2);
      this.setVariable('mid', mid);
      this.setPointer('mid', mid, 'mid');
      this.setPointer('left', left, 'left');
      this.setPointer('right', right - 1, 'right');
      
      steps.push(this.snapshot({
        message: `mid = ${mid}, arr[${mid}] = ${this.array[mid]}`,
        messageType: 'comparison',
        description: `Is ${this.array[mid]} >= ${target}?`
      }));
      
      if (this.array[mid] >= target) {
        ans = mid;
        right = mid;
        steps.push(this.snapshot({
          message: `${this.array[mid]} >= ${target} → potential answer = ${mid}, search left`,
          messageType: 'info'
        }));
      } else {
        left = mid + 1;
        steps.push(this.snapshot({
          message: `${this.array[mid]} < ${target} → search right`,
          messageType: 'info'
        }));
      }
      this.clearPointer('mid');
    }
    
    steps.push(this.snapshot({
      message: `Lower bound of ${target} = index ${ans}`,
      messageType: 'success',
      highlights: ['complete']
    }));
    return steps;
  }
  
  demoUpperBound(target, steps) {
    steps.push(this.snapshot({
      message: `Upper Bound: First index where arr[i] > ${target}`,
      messageType: 'info',
      description: 'Returns index after last occurrence of target. Insertion point to keep sorted.'
    }));
    
    let left = 0, right = this.array.length;
    let ans = this.array.length;
    
    while (left < right) {
      const mid = Math.floor((left + right) / 2);
      this.setVariable('mid', mid);
      this.setPointer('mid', mid, 'mid');
      
      steps.push(this.snapshot({
        message: `mid = ${mid}, arr[${mid}] = ${this.array[mid]}`,
        messageType: 'comparison',
        description: `Is ${this.array[mid]} > ${target}?`
      }));
      
      if (this.array[mid] > target) {
        ans = mid;
        right = mid;
        steps.push(this.snapshot({
          message: `${this.array[mid]} > ${target} → potential answer = ${mid}, search left`,
          messageType: 'info'
        }));
      } else {
        left = mid + 1;
        steps.push(this.snapshot({
          message: `${this.array[mid]} <= ${target} → search right`,
          messageType: 'info'
        }));
      }
      this.clearPointer('mid');
    }
    
    steps.push(this.snapshot({
      message: `Upper bound of ${target} = index ${ans}`,
      messageType: 'success',
      highlights: ['complete']
    }));
    return steps;
  }
  
  demoFirstLast(target, steps) {
    steps.push(this.snapshot({
      message: `First & Last Occurrence of ${target}`,
      messageType: 'info',
      description: 'Two binary searches: lower bound for first, upper bound - 1 for last'
    }));
    
    // First occurrence (lower bound)
    let left = 0, right = this.array.length;
    let first = -1;
    
    while (left < right) {
      const mid = Math.floor((left + right) / 2);
      if (this.array[mid] >= target) {
        if (this.array[mid] === target) first = mid;
        right = mid;
      } else {
        left = mid + 1;
      }
    }
    
    steps.push(this.snapshot({
      message: `First occurrence: index ${first}`,
      messageType: first !== -1 ? 'success' : 'warning'
    }));
    
    // Last occurrence (upper bound - 1)
    left = 0; right = this.array.length;
    let last = -1;
    
    while (left < right) {
      const mid = Math.floor((left + right) / 2);
      if (this.array[mid] > target) {
        right = mid;
      } else {
        if (this.array[mid] === target) last = mid;
        left = mid + 1;
      }
    }
    
    steps.push(this.snapshot({
      message: `Last occurrence: index ${last}`,
      messageType: last !== -1 ? 'success' : 'warning'
    }));
    
    if (first !== -1) {
      steps.push(this.snapshot({
        message: `Total occurrences: ${last - first + 1}`,
        messageType: 'success',
        highlights: ['complete']
      }));
    }
    
    return steps;
  }
  
  demoAll(target, steps) {
    this.demoLowerBound(target, steps);
    this.demoUpperBound(target, steps);
    this.demoFirstLast(target, steps);
    return steps;
  }
}

const boundsGenerator = new BoundsGenerator();

export function generateBoundsSteps(input) {
  return boundsGenerator.generate(input);
}

export { BoundsGenerator };
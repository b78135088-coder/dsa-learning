/**
 * Two Pointers Technique - Step Generator
 * Covers: Two Sum (sorted), Remove Duplicates, Reverse Array, Container With Most Water
 */

import { ArrayStepGenerator } from '../player.js';

class TwoPointersGenerator extends ArrayStepGenerator {
  generate(input) {
    this.init(input);
    const steps = [];
    const { array, target, mode } = this.parseInput(input);
    this.array = [...array];
    const n = this.array.length;
    
    if (mode === 'twoSum' || !mode) {
      return this.generateTwoSum(array, target, steps);
    } else if (mode === 'removeDuplicates') {
      return this.generateRemoveDuplicates(array, steps);
    } else if (mode === 'reverseArray') {
      return this.generateReverseArray(array, steps);
    } else if (mode === 'containerWater') {
      return this.generateContainerWater(array, steps);
    }
    
    return steps;
  }
  
  parseInput(input) {
    if (Array.isArray(input)) {
      return { array: input, target: 9, mode: 'twoSum' };
    }
    return { 
      array: input.array || [2, 7, 11, 15], 
      target: input.target || 9,
      mode: input.mode || 'twoSum'
    };
  }
  
  generateTwoSum(array, target, steps) {
    const n = array.length;
    this.array = [...array].sort((a, b) => a - b); // Sort for two pointers
    
    steps.push(this.snapshot({
      message: `Two Sum (sorted array): Find two numbers that add up to ${target}`,
      messageType: 'info',
      description: 'Use two pointers at both ends, move based on sum comparison'
    }));
    
    let left = 0, right = n - 1;
    this.setPointer('left', left, 'left');
    this.setPointer('right', right, 'right');
    this.setVariable('target', target);
    
    steps.push(this.snapshot({
      message: `Start: left=0 (${this.array[left]}), right=${n-1} (${this.array[right]})`,
      messageType: 'info',
      description: 'Pointers at both ends of sorted array'
    }));
    
    while (left < right) {
      const sum = this.array[left] + this.array[right];
      this.setVariable('sum', sum);
      
      steps.push(this.snapshot({
        message: `Sum = ${this.array[left]} + ${this.array[right]} = ${sum}`,
        messageType: 'comparison',
        description: `Compare sum (${sum}) with target (${target})`
      }));
      
      if (sum === target) {
        steps.push(this.snapshot({
          message: `Found! ${this.array[left]} + ${this.array[right]} = ${target}`,
          messageType: 'success',
          description: `Pair found at indices ${left} and ${right}: [${this.array[left]}, ${this.array[right]}]`,
          highlights: ['found']
        }));
        this.setVariable('found', true);
        this.setVariable('result', [left, right]);
        break;
      } else if (sum < target) {
        steps.push(this.snapshot({
          message: `${sum} < ${target}, move left pointer right to increase sum`,
          messageType: 'info',
          description: 'Sum too small, need larger value. Move left pointer right.'
        }));
        left++;
        this.setPointer('left', left, 'left');
      } else {
        steps.push(this.snapshot({
          message: `${sum} > ${target}, move right pointer left to decrease sum`,
          messageType: 'info',
          description: 'Sum too large, need smaller value. Move right pointer left.'
        }));
        right--;
        this.setPointer('right', right, 'right');
      }
    }
    
    if (left >= right) {
      steps.push(this.snapshot({
        message: 'Pointers crossed. No pair found.',
        messageType: 'warning',
        description: 'Target sum not achievable with any pair.'
      }));
      this.setVariable('found', false);
    }
    
    steps[steps.length - 1].metadata = {
      timeComplexity: 'O(n log n) due to sorting, O(n) after sort',
      spaceComplexity: 'O(1)',
      requiresSorted: true
    };
    
    return steps;
  }
  
  generateRemoveDuplicates(array, steps) {
    this.array = [...array];
    const n = this.array.length;
    
    steps.push(this.snapshot({
      message: 'Remove duplicates from sorted array in-place',
      messageType: 'info',
      description: 'Two pointers: slow (write position) and fast (scan position)'
    }));
    
    if (n === 0) return steps;
    
    let slow = 0;
    this.setPointer('slow', slow, 'slow');
    this.setPointer('fast', 1, 'fast');
    
    steps.push(this.snapshot({
      message: `Initialize: slow = ${slow} (last unique), fast = 1 (scanning)`,
      messageType: 'info'
    }));
    
    for (let fast = 1; fast < n; fast++) {
      this.setPointer('fast', fast, 'fast');
      this.setVariable('fast', fast);
      
      steps.push(this.snapshot({
        message: `Compare arr[${slow}] (${this.array[slow]}) with arr[${fast}] (${this.array[fast]})`,
        messageType: 'comparison',
        description: 'Check if fast pointer found a new unique element'
      }));
      
      if (this.array[fast] !== this.array[slow]) {
        slow++;
        this.array[slow] = this.array[fast];
        this.setPointer('slow', slow, 'slow');
        
        steps.push(this.snapshot({
          message: `New unique element! Move slow to ${slow}, copy ${this.array[fast]}`,
          messageType: 'success',
          description: `Unique elements so far: ${slow + 1}`
        }));
      } else {
        steps.push(this.snapshot({
          message: `Duplicate found (${this.array[fast]}), skip`,
          messageType: 'info',
          description: 'Fast continues scanning, slow stays at last unique'
        }));
      }
    }
    
    steps.push(this.snapshot({
      message: `Done! Unique length = ${slow + 1}, array = [${this.array.slice(0, slow+1).join(', ')}]`,
      messageType: 'success',
      description: 'First slow+1 elements are unique'
    }));
    
    steps[steps.length - 1].metadata = {
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      newLength: slow + 1
    };
    
    return steps;
  }
  
  generateReverseArray(array, steps) {
    this.array = [...array];
    const n = this.array.length;
    
    steps.push(this.snapshot({
      message: 'Reverse array in-place using two pointers',
      messageType: 'info',
      description: 'Swap elements from both ends moving toward center'
    }));
    
    let left = 0, right = n - 1;
    this.setPointer('left', left, 'left');
    this.setPointer('right', right, 'right');
    
    while (left < right) {
      steps.push(this.snapshot({
        message: `Swap arr[${left}] (${this.array[left]}) with arr[${right}] (${this.array[right]})`,
        messageType: 'swap',
        description: 'Swap elements at left and right pointers'
      }));
      
      [this.array[left], this.array[right]] = [this.array[right], this.array[left]];
      
      steps.push(this.snapshot({
        message: `After swap: arr[${left}]=${this.array[left]}, arr[${right}]=${this.array[right]}`,
        messageType: 'info'
      }));
      
      left++; right--;
      this.setPointer('left', left, 'left');
      this.setPointer('right', right, 'right');
    }
    
    steps.push(this.snapshot({
      message: `Reversed! Array: [${this.array.join(', ')}]`,
      messageType: 'success',
      highlights: ['complete']
    }));
    
    return steps;
  }
  
  generateContainerWater(array, steps) {
    this.array = [...array];
    const n = this.array.length;
    
    steps.push(this.snapshot({
      message: 'Container With Most Water: find two lines that hold max water',
      messageType: 'info',
      description: 'Area = distance * min(height[left], height[right])'
    }));
    
    let left = 0, right = n - 1;
    let maxArea = 0;
    this.setPointer('left', left, 'left');
    this.setPointer('right', right, 'right');
    this.setVariable('maxArea', 0);
    
    while (left < right) {
      const height = Math.min(this.array[left], this.array[right]);
      const width = right - left;
      const area = height * width;
      
      steps.push(this.snapshot({
        message: `Height = min(${this.array[left]}, ${this.array[right]}) = ${height}, Width = ${width}, Area = ${area}`,
        messageType: 'comparison',
        description: `Current area ${area} vs max so far ${maxArea}`
      }));
      
      if (area > maxArea) {
        maxArea = area;
        this.setVariable('maxArea', maxArea);
        steps.push(this.snapshot({
          message: `New max area: ${maxArea}`,
          messageType: 'success'
        }));
      }
      
      if (this.array[left] < this.array[right]) {
        steps.push(this.snapshot({
          message: `Left line (${this.array[left]}) shorter, move left++`,
          messageType: 'info'
        }));
        left++;
      } else {
        steps.push(this.snapshot({
          message: `Right line (${this.array[right]}) shorter or equal, move right--`,
          messageType: 'info'
        }));
        right--;
      }
      
      this.setPointer('left', left, 'left');
      this.setPointer('right', right, 'right');
    }
    
    steps.push(this.snapshot({
      message: `Maximum water container area = ${maxArea}`,
      messageType: 'success',
      highlights: ['complete']
    }));
    
    return steps;
  }
}

const twoPointersGenerator = new TwoPointersGenerator();

export function generateTwoPointersSteps(input) {
  return twoPointersGenerator.generate(input);
}

export { TwoPointersGenerator };
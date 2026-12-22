/**
 * Kadane's Algorithm - Maximum Subarray Sum
 */

import { ArrayStepGenerator } from '../player.js';

class KadaneGenerator extends ArrayStepGenerator {
  generate(input) {
    this.init(input);
    const steps = [];
    const n = this.array.length;
    
    steps.push(this.snapshot({
      message: `Starting Kadane's Algorithm for maximum subarray sum`,
      messageType: 'info',
      description: 'Find contiguous subarray with largest sum. Track max ending here and max so far.'
    }));
    
    if (n === 0) {
      steps.push(this.snapshot({
        message: 'Empty array, max sum is 0',
        messageType: 'warning'
      }));
      return steps;
    }
    
    let maxEndingHere = this.array[0];
    let maxSoFar = this.array[0];
    let start = 0, end = 0;
    let tempStart = 0;
    
    this.setVariable('maxEndingHere', maxEndingHere);
    this.setVariable('maxSoFar', maxSoFar);
    this.setVariable('start', start);
    this.setVariable('end', end);
    this.setPointer('current', 0, 'current');
    this.setPointer('bestStart', start, 'bestStart');
    this.setPointer('bestEnd', end, 'bestEnd');
    
    steps.push(this.snapshot({
      message: `Initialize: maxEndingHere = ${maxEndingHere}, maxSoFar = ${maxSoFar}`,
      messageType: 'info',
      description: 'Start with first element as both current max and global max'
    }));
    
    for (let i = 1; i < n; i++) {
      this.setLine(10);
      this.setVariable('i', i);
      this.setPointer('current', i, 'current');
      
      const currentVal = this.array[i];
      
      steps.push(this.snapshot({
        message: `At index ${i}: value = ${currentVal}`,
        messageType: 'info',
        description: `Consider extending subarray or starting new at index ${i}`
      }));
      
      this.setLine(12);
      const extendSum = maxEndingHere + currentVal;
      
      steps.push(this.snapshot({
        message: `Extend previous: ${maxEndingHere} + ${currentVal} = ${extendSum} vs start new: ${currentVal}`,
        messageType: 'comparison',
        description: 'Compare extending previous subarray vs starting fresh at current element'
      }));
      
      this.setLine(13);
      if (extendSum < currentVal) {
        maxEndingHere = currentVal;
        tempStart = i;
        this.setVariable('maxEndingHere', maxEndingHere);
        this.setVariable('tempStart', tempStart);
        
        steps.push(this.snapshot({
          message: `Starting new subarray at index ${i}: maxEndingHere = ${currentVal}`,
          messageType: 'info',
          description: 'Current element alone is better than extending. Reset subarray start.'
        }));
        this.setPointer('bestStart', i, 'bestStart');
      } else {
        maxEndingHere = extendSum;
        this.setVariable('maxEndingHere', maxEndingHere);
        
        steps.push(this.snapshot({
          message: `Extending subarray: maxEndingHere = ${extendSum}`,
          messageType: 'info',
          description: 'Extending previous subarray gives better sum'
        }));
      }
      
      this.setLine(15);
      if (maxEndingHere > maxSoFar) {
        maxSoFar = maxEndingHere;
        start = tempStart;
        end = i;
        this.setVariable('maxSoFar', maxSoFar);
        this.setVariable('start', start);
        this.setVariable('end', end);
        this.setPointer('bestStart', start, 'bestStart');
        this.setPointer('bestEnd', end, 'bestEnd');
        
        steps.push(this.snapshot({
          message: `New maximum! maxSoFar = ${maxSoFar}, subarray [${start}..${end}]`,
          messageType: 'success',
          description: `Found better subarray from index ${start} to ${end}`
        }));
      }
    }
    
    // Final
    this.clearPointer('current');
    steps.push(this.snapshot({
      message: `Maximum subarray sum = ${maxSoFar} (indices ${start} to ${end})`,
      messageType: 'success',
      description: `Subarray: [${this.array.slice(start, end+1).join(', ')}]`,
      highlights: ['complete']
    }));
    
    steps[steps.length - 1].metadata = {
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      subarray: this.array.slice(start, end+1)
    };
    
    return steps;
  }
}

const kadaneGenerator = new KadaneGenerator();

export function generateKadaneSteps(input) {
  return kadaneGenerator.generate(input);
}

export { KadaneGenerator };
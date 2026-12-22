/**
 * Insertion Sort Step Generator
 */

import { ArrayStepGenerator } from '../player.js';

class InsertionSortGenerator extends ArrayStepGenerator {
  generate(input) {
    this.init(input);
    const steps = [];
    const n = this.array.length;
    
    steps.push(this.snapshot({
      message: `Insertion Sort on array of length ${n}`,
      messageType: 'info',
      description: 'Build sorted portion from left to right. Insert each element into correct position.'
    }));
    
    for (let i = 1; i < n; i++) {
      const key = this.array[i];
      this.setVariable('i', i);
      this.setVariable('key', key);
      this.setPointer('i', i, 'key');
      
      steps.push(this.snapshot({
        message: `Pass ${i}: Insert key = ${key} into sorted part [0..${i-1}]`,
        messageType: 'info',
        description: `Sorted part: [${this.array.slice(0, i).join(', ')}]`
      }));
      
      let j = i - 1;
      this.setPointer('j', j, 'j');
      
      while (j >= 0 && this.array[j] > key) {
        this.setVariable('j', j);
        
        steps.push(this.snapshot({
          message: `Compare ${this.array[j]} > ${key}: shift right`,
          messageType: 'comparison',
          description: `Move ${this.array[j]} from index ${j} to ${j+1}`
        }));
        
        this.array[j + 1] = this.array[j];
        j--;
        this.setPointer('j', j, 'j');
      }
      
      this.array[j + 1] = key;
      this.clearPointer('j');
      this.clearPointer('i');
      
      steps.push(this.snapshot({
        message: `Insert ${key} at position ${j + 1}`,
        messageType: 'success',
        description: `Array now: [${this.array.slice(0, i+1).join(', ')}] (sorted part grown)`
      }));
    }
    
    steps.push(this.snapshot({
      message: `Insertion Sort complete! Sorted array: [${this.array.join(', ')}]`,
      messageType: 'success',
      highlights: ['complete']
    }));
    
    steps[steps.length - 1].metadata = {
      timeComplexity: 'O(n²) worst/average, O(n) best (already sorted)',
      spaceComplexity: 'O(1)',
      stable: true,
      inPlace: true,
      adaptive: true
    };
    
    return steps;
  }
}

const insertionSortGenerator = new InsertionSortGenerator();

export function generateInsertionSortSteps(input) {
  return insertionSortGenerator.generate(input);
}

export { InsertionSortGenerator };
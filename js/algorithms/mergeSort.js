/**
 * Merge Sort Algorithm - Step Generator
 */

import { ArrayStepGenerator } from '../player.js';

class MergeSortGenerator extends ArrayStepGenerator {
  generate(input) {
    this.init(input);
    const steps = [];
    const n = this.array.length;
    const originalArray = [...this.array];
    
    steps.push(this.snapshot({
      message: `Starting Merge Sort on array of length ${n}`,
      messageType: 'info',
      description: 'Merge sort uses divide and conquer: split array recursively, then merge sorted halves.'
    }));
    
    // We'll simulate the recursive calls with a stack
    const mergeSortSteps = this.mergeSortRecursive(0, n - 1, 0, steps);
    
    // Final result
    steps.push(this.snapshot({
      message: 'Merge Sort complete! Array is now sorted.',
      messageType: 'success',
      description: `Final sorted array: [${this.array.join(', ')}]`,
      highlights: ['complete']
    }));
    
    mergeSortSteps[mergeSortSteps.length - 1].metadata = {
      timeComplexity: 'O(n log n) worst/average/best',
      spaceComplexity: 'O(n)',
      stable: true,
      inPlace: false
    };
    
    return mergeSortSteps;
  }
  
  mergeSortRecursive(left, right, depth, steps) {
    if (left >= right) return steps;
    
    const mid = Math.floor((left + right) / 2);
    
    // Show dividing
    steps.push(this.snapshot({
      message: `Divide: split range [${left}..${right}] at mid=${mid}`,
      messageType: 'info',
      description: `Recursively sort left half [${left}..${mid}] and right half [${mid+1}..${right}]`
    }));
    
    // Recurse left
    this.mergeSortRecursive(left, mid, depth + 1, steps);
    // Recurse right
    this.mergeSortRecursive(mid + 1, right, depth + 1, steps);
    
    // Merge
    steps.push(this.snapshot({
      message: `Merge: combine sorted halves [${left}..${mid}] and [${mid+1}..${right}]`,
      messageType: 'info',
      description: 'Merge two sorted subarrays into one sorted array'
    }));
    
    this.merge(left, mid, right, steps);
    
    return steps;
  }
  
  merge(left, mid, right, steps) {
    const leftArr = this.array.slice(left, mid + 1);
    const rightArr = this.array.slice(mid + 1, right + 1);
    
    this.setPointer('leftArr', left, 'L');
    this.setPointer('rightArr', mid + 1, 'R');
    this.setPointer('mergeIdx', left, 'merged');
    
    let i = 0, j = 0, k = left;
    
    while (i < leftArr.length && j < rightArr.length) {
      this.setLine(30);
      this.setVariable('i', i);
      this.setVariable('j', j);
      this.setVariable('k', k);
      
      steps.push(this.snapshot({
        message: `Compare left[${i}]=${leftArr[i]} with right[${j}]=${rightArr[j]}`,
        messageType: 'comparison',
        description: 'Compare elements from both halves, take smaller one'
      }));
      
      this.setLine(32);
      if (leftArr[i] <= rightArr[j]) {
        this.array[k] = leftArr[i];
        steps.push(this.snapshot({
          message: `${leftArr[i]} <= ${rightArr[j]}, take from left half`,
          messageType: 'info',
          description: `Place ${leftArr[i]} at position ${k}`
        }));
        i++;
      } else {
        this.array[k] = rightArr[j];
        steps.push(this.snapshot({
          message: `${leftArr[i]} > ${rightArr[j]}, take from right half`,
          messageType: 'info',
          description: `Place ${rightArr[j]} at position ${k}`
        }));
        j++;
      }
      k++;
      this.setPointer('mergeIdx', k, 'merged');
    }
    
    // Copy remaining
    while (i < leftArr.length) {
      this.array[k] = leftArr[i];
      steps.push(this.snapshot({
        message: `Copy remaining left[${i}]=${leftArr[i]} to position ${k}`,
        messageType: 'info',
        description: 'Left half has remaining elements'
      }));
      i++; k++;
      this.setPointer('mergeIdx', k, 'merged');
    }
    
    while (j < rightArr.length) {
      this.array[k] = rightArr[j];
      steps.push(this.snapshot({
        message: `Copy remaining right[${j}]=${rightArr[j]} to position ${k}`,
        messageType: 'info',
        description: 'Right half has remaining elements'
      }));
      j++; k++;
      this.setPointer('mergeIdx', k, 'merged');
    }
    
    this.clearPointer('leftArr');
    this.clearPointer('rightArr');
    this.clearPointer('mergeIdx');
    
    steps.push(this.snapshot({
      message: `Merged range [${left}..${right}] is now sorted`,
      messageType: 'success',
      description: `Subarray [${left}..${right}] = [${this.array.slice(left, right+1).join(', ')}]`
    }));
  }
}

const mergeSortGenerator = new MergeSortGenerator();

export function generateMergeSortSteps(input) {
  return mergeSortGenerator.generate(input);
}

export { MergeSortGenerator };
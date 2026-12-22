/**
 * Quick Sort Algorithm - Step Generator
 */

import { ArrayStepGenerator } from '../player.js';

class QuickSortGenerator extends ArrayStepGenerator {
  generate(input) {
    this.init(input);
    const steps = [];
    const n = this.array.length;
    const originalArray = [...this.array];
    
    steps.push(this.snapshot({
      message: `Starting Quick Sort on array of length ${n}`,
      messageType: 'info',
      description: 'Quick sort uses divide and conquer with partitioning around a pivot'
    }));
    
    this.quickSortRecursive(0, n - 1, steps);
    
    steps.push(this.snapshot({
      message: 'Quick Sort complete! Array is now sorted.',
      messageType: 'success',
      description: `Final sorted array: [${this.array.join(', ')}]`,
      highlights: ['complete']
    }));
    
    steps[steps.length - 1].metadata = {
      timeComplexity: 'O(n log n) average, O(n²) worst',
      spaceComplexity: 'O(log n) average',
      stable: false,
      inPlace: true
    };
    
    return steps;
  }
  
  quickSortRecursive(low, high, steps) {
    if (low >= high) return;
    
    // Partition
    const pivotIndex = this.partition(low, high, steps);
    
    // Recurse on left and right partitions
    this.quickSortRecursive(low, pivotIndex - 1, steps);
    this.quickSortRecursive(pivotIndex + 1, high, steps);
  }
  
  partition(low, high, steps) {
    const pivot = this.array[high];
    this.setVariable('pivot', pivot);
    this.setPointer('pivot', high, 'pivot');
    this.setPointer('i', low - 1, 'i');
    
    steps.push(this.snapshot({
      message: `Partition [${low}..${high}]: pivot = ${pivot} (at index ${high})`,
      messageType: 'info',
      description: 'Elements <= pivot go left, > pivot go right. i tracks boundary.'
    }));
    
    let i = low - 1;
    
    for (let j = low; j < high; j++) {
      this.setPointer('j', j, 'j');
      this.setVariable('j', j);
      
      steps.push(this.snapshot({
        message: `Check arr[${j}] = ${this.array[j]} against pivot ${pivot}`,
        messageType: 'comparison',
        description: `Is ${this.array[j]} <= ${pivot}?`
      }));
      
      if (this.array[j] <= pivot) {
        i++;
        this.setPointer('i', i, 'i');
        
        if (i !== j) {
          steps.push(this.snapshot({
            message: `${this.array[j]} <= ${pivot}, swap arr[${i}] (${this.array[i]}) with arr[${j}] (${this.array[j]})`,
            messageType: 'swap',
            description: 'Move smaller element to left partition'
          }));
          
          [this.array[i], this.array[j]] = [this.array[j], this.array[i]];
        } else {
          steps.push(this.snapshot({
            message: `${this.array[j]} <= ${pivot}, already in correct partition`,
            messageType: 'info'
          }));
        }
        
        this.setVariable('i', i);
      } else {
        steps.push(this.snapshot({
          message: `${this.array[j]} > ${pivot}, stays in right partition`,
          messageType: 'info'
        }));
      }
      
      this.clearPointer('j');
    }
    
    // Place pivot in correct position
    const pivotPos = i + 1;
    if (pivotPos !== high) {
      steps.push(this.snapshot({
        message: `Place pivot: swap arr[${pivotPos}] (${this.array[pivotPos]}) with arr[${high}] (${pivot})`,
        messageType: 'swap',
        description: 'Pivot goes to its final sorted position'
      }));
      
      [this.array[pivotPos], this.array[high]] = [this.array[high], this.array[pivotPos]];
    } else {
      steps.push(this.snapshot({
        message: `Pivot already at correct position ${pivotPos}`,
        messageType: 'info'
      }));
    }
    
    this.clearPointer('i');
    this.clearPointer('pivot');
    this.setPointer('pivot', pivotPos, 'pivot');
    
    steps.push(this.snapshot({
      message: `Partition complete. Pivot at index ${pivotPos}. Left: [${low}..${pivotPos-1}], Right: [${pivotPos+1}..${high}]`,
      messageType: 'success',
      description: `Array: [${this.array.join(', ')}]`
    }));
    
    this.clearPointer('pivot');
    
    return pivotPos;
  }
}

const quickSortGenerator = new QuickSortGenerator();

export function generateQuickSortSteps(input) {
  return quickSortGenerator.generate(input);
}

export { QuickSortGenerator };
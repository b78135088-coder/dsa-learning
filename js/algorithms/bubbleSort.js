/**
 * Bubble Sort Algorithm - Step Generator
 * Generates visualization steps for the shared player with enhanced highlighting
 */

import { ArrayStepGenerator } from '../player.js';

class BubbleSortGenerator extends ArrayStepGenerator {
  generate(input) {
    this.init(input);
    const steps = [];
    const n = this.array.length;
    
    // Initial state
    steps.push(this.snapshot({
      message: `Starting Bubble Sort on array of length ${n}`,
      messageType: 'info',
      description: 'Initialize: array loaded, outer loop will run n-1 times',
      codeHighlight: [1, 2],
      vizHighlight: { current: [0] },
      varHighlight: ['n'],
      outputHighlight: [],
      stepHighlight: 0
    }));
    
    // Outer loop: n-1 passes
    for (let i = 0; i < n - 1; i++) {
      this.setLine(10);
      this.setVariable('pass', i + 1);
      this.setVariable('n', n);
      this.setPointer('i', n - 1 - i, 'sorted boundary');
      
      steps.push(this.snapshot({
        message: `Pass ${i + 1}: bubble largest unsorted element to position ${n - 1 - i}`,
        messageType: 'info',
        description: `Outer loop iteration ${i + 1} of ${n - 1}. Elements at indices > ${n - 1 - i} are already sorted.`,
        codeHighlight: [4, 5],
        vizHighlight: { current: [n - 1 - i], pointers: ['i'] },
        varHighlight: ['pass', 'i'],
        outputHighlight: [],
        stepHighlight: steps.length
      }));
      
      let swapped = false;
      
      // Inner loop: compare adjacent elements
      for (let j = 0; j < n - 1 - i; j++) {
        this.setLine(12);
        this.setVariable('j', j);
        this.setPointer('j', j, 'current');
        this.setPointer('j+1', j + 1, 'next');
        
        steps.push(this.snapshot({
          message: `Comparing arr[${j}] (${this.array[j]}) and arr[${j + 1}] (${this.array[j + 1]})`,
          messageType: 'comparison',
          description: `Compare adjacent elements at indices ${j} and ${j + 1}`,
          codeHighlight: [6, 7],
          vizHighlight: { 
            comparing: [j, j + 1], 
            pointers: ['j', 'j+1'],
            indices: [j, j + 1]
          },
          varHighlight: ['j'],
          outputHighlight: [],
          stepHighlight: steps.length
        }));
        
        this.setLine(13);
        if (this.array[j] > this.array[j + 1]) {
          // Swap needed
          const oldJ = this.array[j];
          const oldJ1 = this.array[j + 1];
          
          steps.push(this.snapshot({
            message: `${oldJ} > ${oldJ1} is true, so we swap them`,
            messageType: 'swap',
            description: `Elements are out of order. Swapping arr[${j}] and arr[${j + 1}]`,
            codeHighlight: [7, 8, 9, 10, 11],
            vizHighlight: { 
              swapping: [j, j + 1], 
              pointers: ['j', 'j+1'],
              indices: [j, j + 1]
            },
            varHighlight: [],
            outputHighlight: [],
            stepHighlight: steps.length
          }));
          
          // Perform swap
          this.setLine(14);
          [this.array[j], this.array[j + 1]] = [this.array[j + 1], this.array[j]];
          swapped = true;
          this.setVariable('swapped', true);
          
          steps.push(this.snapshot({
            message: `Swapped arr[${j}] (${oldJ}) with arr[${j + 1}] (${oldJ1})`,
            messageType: 'swap',
            description: `After swap: arr[${j}] = ${this.array[j]}, arr[${j + 1}] = ${this.array[j + 1]}`,
            codeHighlight: [8, 9, 10, 11],
            vizHighlight: { 
              swapping: [j, j + 1], 
              pointers: ['j', 'j+1'],
              indices: [j, j + 1]
            },
            varHighlight: ['swapped'],
            outputHighlight: [],
            stepHighlight: steps.length
          }));
          
        } else {
          // No swap needed
          steps.push(this.snapshot({
            message: `${this.array[j]} > ${this.array[j + 1]} is false, no swap needed`,
            messageType: 'info',
            description: `Elements are in correct order. Moving to next pair.`,
            codeHighlight: [7],
            vizHighlight: { 
              comparing: [j, j + 1], 
              pointers: ['j', 'j+1'],
              indices: [j, j + 1]
            },
            varHighlight: [],
            outputHighlight: [],
            stepHighlight: steps.length
          }));
        }
        
        // Clear pointers for this comparison
        this.clearPointer('j');
        this.clearPointer('j+1');
      }
      
      // Mark the last element of this pass as sorted
      this.setLine(20);
      const sortedIndex = n - 1 - i;
      this.setVariable(`sorted[${sortedIndex}]`, true);
      
      steps.push(this.snapshot({
        message: `Pass ${i + 1} complete. Element ${this.array[sortedIndex]} is now in its final sorted position.`,
        messageType: 'success',
        description: `The largest element of the unsorted portion has bubbled to index ${sortedIndex}.`,
        codeHighlight: [14, 15],
        vizHighlight: { 
          sorted: [sortedIndex],
          sortedBoundary: sortedIndex
        },
        varHighlight: [`sorted[${sortedIndex}]`],
        outputHighlight: [],
        stepHighlight: steps.length
      }));
      
      // Early termination optimization
      if (!swapped) {
        this.setLine(22);
        this.setVariable('earlyExit', true);
        
        steps.push(this.snapshot({
          message: 'No swaps occurred in this pass. Array is already sorted — early exit!',
          messageType: 'success',
          description: 'Optimization: if no swaps happen, the array is sorted. Breaking early.',
          codeHighlight: [14],
          vizHighlight: { sorted: Array.from({length: n - i - 1}, (_, k) => n - 1 - k) },
          varHighlight: ['earlyExit'],
          outputHighlight: [],
          stepHighlight: steps.length
        }));
        break;
      }
      
      this.setVariable('swapped', false);
      this.clearPointer('i');
    }
    
    // Final state
    this.setLine(25);
    this.clearPointer('i');
    this.setVariable('sorted', true);
    
    steps.push(this.snapshot({
      message: 'Bubble Sort complete! Array is now sorted.',
      messageType: 'success',
      description: `Final sorted array: [${this.array.join(', ')}]`,
      codeHighlight: [16, 17],
      vizHighlight: { 
        sorted: Array.from({length: n}, (_, k) => k),
        sortedAll: true
      },
      varHighlight: ['sorted'],
      outputHighlight: [],
      stepHighlight: steps.length,
      metadata: {
        timeComplexity: 'O(n²) worst/average, O(n) best',
        spaceComplexity: 'O(1)',
        stable: true,
        inPlace: true
      }
    }));
    
    return steps;
  }
}

// Create instance and register
const bubbleSortGenerator = new BubbleSortGenerator();

function generateBubbleSortSteps(input) {
  return bubbleSortGenerator.generate(input);
}

// Export for registration
export { generateBubbleSortSteps, BubbleSortGenerator };

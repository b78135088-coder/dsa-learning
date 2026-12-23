/**
 * Array Traversal Step Generator
 * Visit each element once: print it, accumulate sum, track max.
 */

import { ArrayStepGenerator } from '../player.js';

class ArrayTraversalGenerator extends ArrayStepGenerator {
  generate(input) {
    const arr = Array.isArray(input) ? input.filter(v => typeof v === 'number') : [5, 2, 9, 1, 5, 6];
    const data = arr.length ? arr : [5, 2, 9, 1, 5, 6];
    this.init(data);
    const steps = [];
    const n = data.length;

    steps.push(this.snapshot({
      message: `Traverse array of length ${n}`,
      messageType: 'info',
      description: 'Visit every element once with one loop: print it, add to sum, track the maximum.',
      codeHighlight: [3, 4],
      vizHighlight: { current: [0] },
      varHighlight: ['sum', 'max'],
      stepHighlight: 0
    }));

    let sum = 0;
    let max = data[0];

    for (let i = 0; i < n; i++) {
      const x = data[i];
      this.setLine(5);
      this.setVariable('i', i);
      this.setVariable('x', x);
      this.setPointer('i', i, 'i');

      sum += x;
      this.setVariable('sum', sum);
      this.addOutput(`${i}: ${x}`);

      steps.push(this.snapshot({
        message: `i=${i}: arr[${i}] = ${x}, sum = ${sum}`,
        messageType: 'info',
        description: `Visited index ${i}. Running sum is now ${sum}.`,
        codeHighlight: [5, 6, 7, 9],
        vizHighlight: { current: [i], indices: [i], pointers: ['i'] },
        varHighlight: ['i', 'x', 'sum'],
        stepHighlight: steps.length
      }));

      if (x > max) {
        max = x;
        this.setVariable('max', max);
        steps.push(this.snapshot({
          message: `${x} > previous max, so max = ${x}`,
          messageType: 'success',
          description: `New maximum ${max} found at index ${i}.`,
          codeHighlight: [8],
          vizHighlight: { current: [i], indices: [i] },
          varHighlight: ['max'],
          stepHighlight: steps.length
        }));
      }
      this.clearPointer('i');
    }

    this.addOutput(`sum=${sum}, max=${max}`);
    const last = this.snapshot({
      message: `Traversal complete: sum = ${sum}, max = ${max}`,
      messageType: 'success',
      description: `Every element visited exactly once. One loop = O(n) time, O(1) extra space.`,
      codeHighlight: [11],
      vizHighlight: { sorted: Array.from({ length: n }, (_, k) => k) },
      varHighlight: ['sum', 'max'],
      stepHighlight: steps.length,
      highlights: ['complete']
    });
    last.metadata = { timeComplexity: 'O(n)', spaceComplexity: 'O(1)' };
    steps.push(last);
    return steps;
  }
}

export function generateArrayTraversalSteps(input) {
  return new ArrayTraversalGenerator().generate(input);
}
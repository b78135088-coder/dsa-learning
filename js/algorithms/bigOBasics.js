/**
 * Big O Basics Step Generator
 * Shows how work grows when n doubles: O(1), O(log n), O(n), O(n^2).
 */

import { ArrayStepGenerator } from '../player.js';

class BigOBasicsGenerator extends ArrayStepGenerator {
  generate(input) {
    this.init([1, 3, 8, 64]);
    const steps = [];

    steps.push(this.snapshot({
      message: 'Big O measures growth, not seconds',
      messageType: 'info',
      description: 'When n doubles, how much more work? Boxes show work for O(1), O(log n), O(n), O(n squared).',
      codeHighlight: [1, 2],
      vizHighlight: { current: [0] },
      stepHighlight: 0
    }));

    [8, 16, 32].forEach((n) => {
      const logn = Math.round(Math.log2(n));
      this.array = [1, logn, n, n * n];
      this.setVariable('n', n);
      this.setVariable('log2(n)', logn);
      this.setVariable('n squared', n * n);
      this.setPointer('nSq', 3, 'n squared');

      steps.push(this.snapshot({
        message: `n = ${n}: O(1)=1, O(log n)=${logn}, O(n)=${n}, O(n²)=${n * n}`,
        messageType: 'comparison',
        description: `At n=${n} the four boxes are the work amounts. Watch the last box explode.`,
        codeHighlight: [4, 5, 6, 7],
        vizHighlight: { comparing: [2, 3], indices: [0, 1, 2, 3], pointers: ['nSq'] },
        varHighlight: ['n', 'log2(n)', 'n squared'],
        stepHighlight: steps.length
      }));
      this.clearPointer('nSq');
    });

    const last = this.snapshot({
      message: 'Doubling n: O(n) doubles, O(n²) quadruples, O(log n) adds 1',
      messageType: 'success',
      description: 'Drop constants, keep the fastest-growing term. That dominant term is the Big O.',
      codeHighlight: [9, 10],
      vizHighlight: { current: [3] },
      varHighlight: [],
      stepHighlight: steps.length,
      highlights: ['complete']
    });
    last.metadata = { timeComplexity: 'O(1) < O(log n) < O(n) < O(n log n) < O(n^2)', spaceComplexity: 'separate measure' };
    steps.push(last);
    return steps;
  }
}

export function generateBigOBasicsSteps(input) {
  return new BigOBasicsGenerator().generate(input);
}
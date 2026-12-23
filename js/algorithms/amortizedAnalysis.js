/**
 * Amortized Analysis Step Generator
 * Dynamic array growth: capacity doubles, total copies stay O(n).
 */

import { ArrayStepGenerator } from '../player.js';

class AmortizedAnalysisGenerator extends ArrayStepGenerator {
  generate(input) {
    this.init([]);
    const steps = [];
    let capacity = 1;
    let totalCopies = 0;
    const values = [10, 20, 30, 40, 50, 60, 70, 80];

    steps.push(this.snapshot({
      message: 'Dynamic array starts empty, capacity = 1',
      messageType: 'info',
      description: 'append is usually O(1). When full, grow to double size and copy everything — that one O(n) spike is spread over all inserts.',
      codeHighlight: [2, 3],
      vizHighlight: {},
      varHighlight: ['capacity', 'size'],
      stepHighlight: 0
    }));

    values.forEach((v, idx) => {
      if (idx === capacity) {
        const oldCap = capacity;
        capacity *= 2;
        totalCopies += idx;
        this.setVariable('size', idx);
        this.setVariable('capacity', capacity);
        this.setVariable('totalCopies', totalCopies);
        steps.push(this.snapshot({
          message: `Full! Grow capacity ${oldCap} → ${capacity}, copy ${idx} elements (total copies = ${totalCopies})`,
          messageType: 'warning',
          description: 'This insert is expensive, but resizes happen at 1, 2, 4, 8... so total copying stays under 2n.',
          codeHighlight: [6, 7, 8],
          vizHighlight: { current: [idx - 1] },
          varHighlight: ['capacity', 'totalCopies', 'size'],
          stepHighlight: steps.length
        }));
      }

      this.array.push(v);
      this.setVariable('size', this.array.length);
      this.setVariable('capacity', capacity);
      this.setVariable('totalCopies', totalCopies);
      this.setPointer('tail', this.array.length - 1, 'tail');

      steps.push(this.snapshot({
        message: `append ${v} → size = ${this.array.length}, capacity = ${capacity}`,
        messageType: 'info',
        description: `Ordinary O(1) insert. Total copies so far: ${totalCopies}.`,
        codeHighlight: [4, 5],
        vizHighlight: { current: [this.array.length - 1], pointers: ['tail'] },
        varHighlight: ['size'],
        stepHighlight: steps.length
      }));
      this.clearPointer('tail');
    });

    const last = this.snapshot({
      message: `8 inserts, only ${totalCopies} total copies — amortized O(1) per insert`,
      messageType: 'success',
      description: 'Worst single insert is O(n), but averaged over the whole sequence each append costs constant time.',
      codeHighlight: [10],
      vizHighlight: { sorted: Array.from({ length: this.array.length }, (_, k) => k) },
      varHighlight: ['totalCopies'],
      stepHighlight: steps.length,
      highlights: ['complete']
    });
    last.metadata = { timeComplexity: 'O(1) amortized append, O(n) worst single resize', spaceComplexity: 'O(capacity)' };
    steps.push(last);
    return steps;
  }
}

export function generateAmortizedSteps(input) {
  return new AmortizedAnalysisGenerator().generate(input);
}
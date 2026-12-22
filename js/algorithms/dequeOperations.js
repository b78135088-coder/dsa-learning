/**
 * Deque Operations Step Generator
 * Double-ended queue: add/remove from both ends
 */

class DequeGenerator {
  createStep(overrides = {}) {
    return { line: null, variables: {}, data: null, pointers: {}, message: '', messageType: 'info', output: '', highlights: [], description: '', metadata: {}, ...overrides };
  }
  
  generate(input) {
    const steps = [];
    const { operations } = this.parseInput(input);
    const ops = operations || ['addFirst 1', 'addLast 2', 'addFirst 3', 'removeFirst', 'removeLast'];
    const deque = [];
    
    steps.push(this.createStep({
      message: `Deque (Double-Ended Queue) Operations`,
      messageType: 'info',
      description: 'Add/remove from both front and rear. O(1) for all operations.'
    }));
    
    ops.forEach(op => {
      const [cmd, val] = op.split(' ');
      const v = parseInt(val);
      
      if (cmd === 'addFirst') {
        deque.unshift(v);
        steps.push(this.createStep({ message: `addFirst(${v}) → [${deque.join(' ← ')}]`, messageType: 'info' }));
      } else if (cmd === 'addLast') {
        deque.push(v);
        steps.push(this.createStep({ message: `addLast(${v}) → [${deque.join(' ← ')}]`, messageType: 'info' }));
      } else if (cmd === 'removeFirst') {
        if (deque.length === 0) steps.push(this.createStep({ message: `removeFirst() → empty!`, messageType: 'danger' }));
        else { const removed = deque.shift(); steps.push(this.createStep({ message: `removeFirst() → ${removed} removed. [${deque.join(' ← ')}]`, messageType: 'success' })); }
      } else if (cmd === 'removeLast') {
        if (deque.length === 0) steps.push(this.createStep({ message: `removeLast() → empty!`, messageType: 'danger' }));
        else { const removed = deque.pop(); steps.push(this.createStep({ message: `removeLast() → ${removed} removed. [${deque.join(' ← ')}]`, messageType: 'success' })); }
      }
    });
    
    steps.push(this.createStep({ message: `Final deque: [${deque.join(' ← ')}]`, messageType: 'success', highlights: ['complete'] }));
    return steps;
  }
  
  parseInput(input) {
    if (typeof input === 'object') return { operations: input.operations };
    return { operations: ['addFirst 1', 'addLast 2', 'addFirst 3', 'removeFirst', 'removeLast'] };
  }
  
  createStep(overrides = {}) {
    return { line: null, variables: {}, data: null, pointers: {}, message: '', messageType: 'info', output: '', highlights: [], description: '', metadata: {}, ...overrides };
  }
}

const dequeGenerator = new DequeGenerator();

export function generateDequeSteps(input) {
  return dequeGenerator.generate(input);
}

export { DequeGenerator };
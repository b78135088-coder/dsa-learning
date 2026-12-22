/**
 * PriorityQueue Usage Step Generator
 */

class PriorityQueueGenerator {
  createStep(overrides = {}) {
    return { line: null, variables: {}, data: null, pointers: {}, message: '', messageType: 'info', output: '', highlights: [], description: '', metadata: {}, ...overrides };
  }
  
  generate(input) {
    const steps = [];
    const { array, mode } = this.parseInput(input);
    const arr = array || [5, 2, 9, 1, 5, 6];
    
    steps.push(this.createStep({ message: `Java PriorityQueue (Min Heap by default)`, messageType: 'info', description: 'O(log n) for add/peek/poll. Custom comparator for max heap.' }));
    
    const pq = [];
    const push = (v) => { pq.push(v); pq.sort((a,b) => a-b); };
    const poll = () => pq.shift();
    const peek = () => pq[0];
    
    arr.forEach(v => { push(v); steps.push(this.createStep({ message: `add(${v}) → [${pq.join(', ')}]`, messageType: 'info' })); });
    steps.push(this.createStep({ message: `peek() → ${peek()}`, messageType: 'info' }));
    while (pq.length) { steps.push(this.createStep({ message: `poll() → ${poll()} → [${pq.join(', ')}]`, messageType: 'success' })); }
    steps.push(this.createStep({ message: 'Queue empty', messageType: 'success', highlights: ['complete'] }));
    return steps;
  }
  
  parseInput(input) { return { array: input?.array || [5, 2, 9, 1, 5, 6] }; }
}

export function generatePriorityQueueSteps(input) { return new PriorityQueueGenerator().generate(input); }
/**
 * Doubly Linked List Step Generator
 * Prev/next pointers, insertion, deletion
 */

class DoublyLinkedListGenerator {
  constructor() {}
  
  createStep(overrides = {}) {
    return {
      line: null, variables: {}, data: null, pointers: {},
      message: '', messageType: 'info', output: '', highlights: [],
      description: '', metadata: {}, ...overrides
    };
  }
  
  generate(input) {
    const steps = [];
    const { array } = this.parseInput(input);
    const arr = array || [1, 2, 3];
    
    // Build doubly linked list
    const nodes = arr.map((val, i) => ({ val, prev: null, next: null, id: i }));
    for (let i = 0; i < nodes.length - 1; i++) {
      nodes[i].next = nodes[i + 1];
      nodes[i + 1].prev = nodes[i];
    }
    const head = nodes[0];
    const tail = nodes[nodes.length - 1];
    
    steps.push(this.createStep({
      message: `Doubly Linked List: [${arr.join(' ⇄ ')}]`,
      messageType: 'info',
      description: 'Each node has prev and next pointers. Can traverse both directions.',
      data: { nodes: arr.map((v, i) => ({ val: v, id: i })), type: 'doublyList' }
    }));
    
    // Forward traversal
    steps.push(this.createStep({
      message: `Forward traversal from head`,
      messageType: 'info'
    }));
    
    let current = head;
    while (current) {
      steps.push(this.createStep({
        message: `Visit ${current.val}`,
        messageType: 'info',
        data: { nodes: arr.map((v, i) => ({ val: v, id: i })), type: 'doublyList' },
        pointers: { current: arr.indexOf(current.val) }
      }));
      current = current.next;
    }
    
    // Backward traversal
    steps.push(this.createStep({
      message: `Backward traversal from tail`,
      messageType: 'info'
    }));
    
    current = tail;
    while (current) {
      steps.push(this.createStep({
        message: `Visit ${current.val}`,
        messageType: 'info',
        data: { nodes: arr.map((v, i) => ({ val: v, id: i })), type: 'doublyList' },
        pointers: { current: arr.indexOf(current.val) }
      }));
      current = current.prev;
    }
    
    steps.push(this.createStep({
      message: `Doubly linked list traversal complete`,
      messageType: 'success',
      highlights: ['complete']
    }));
    
    return steps;
  }
  
  parseInput(input) {
    if (Array.isArray(input)) return { array: input };
    if (typeof input === 'object') return { array: input.array || [1, 2, 3] };
    return { array: [1, 2, 3] };
  }
  
  createStep(overrides = {}) {
    return {
      line: null, variables: {}, data: null, pointers: {},
      message: '', messageType: 'info', output: '', highlights: [],
      description: '', metadata: {}, ...overrides
    };
  }
}

const doublyLinkedListGenerator = new DoublyLinkedListGenerator();

export function generateDoublyLinkedListSteps(input) {
  return doublyLinkedListGenerator.generate(input);
}

export { DoublyLinkedListGenerator };
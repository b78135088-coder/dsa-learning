/**
 * Singly Linked List Basics Step Generator
 * Node structure, insertion, deletion, traversal
 */

class SinglyLinkedListGenerator {
  constructor() {
    this.stepId = 0;
  }
  
  createStep(overrides = {}) {
    return {
      line: null,
      variables: {},
      data: null,
      pointers: {},
      message: '',
      messageType: 'info',
      output: '',
      highlights: [],
      description: '',
      metadata: {},
      ...overrides
    };
  }
  
  addStep(steps, step) {
    steps.push(step);
    return step;
  }
  
  generate(input) {
    const steps = [];
    const { array, mode } = this.parseInput(input);
    const arr = array || [1, 2, 3, 4, 5];
    
    // Build a FRESH list per demo (insert/delete mutate theirs)
    const buildList = () => {
      const nodes = arr.map((val, i) => ({ val, next: null, id: i }));
      for (let i = 0; i < nodes.length - 1; i++) nodes[i].next = nodes[i + 1];
      return nodes[0] || null;
    };

    if (mode === 'insert') {
      return this.demoInsert(buildList(), arr, steps);
    } else if (mode === 'delete') {
      return this.demoDelete(buildList(), arr, steps);
    } else if (mode === 'traversal') {
      return this.demoTraversal(buildList(), arr, steps);
    }
    // Default full lesson demo, in learning order: traverse -> insert -> delete.
    // (The learn-in-parts ladder slices this sequence by operation.)
    this.demoTraversal(buildList(), arr, steps);
    this.demoInsert(buildList(), arr, steps);
    this.demoDelete(buildList(), arr, steps);
    return steps;
  }
  
  parseInput(input) {
    if (Array.isArray(input)) return { array: input, mode: 'all' };
    if (typeof input === 'object') return {
      array: input.array || [1, 2, 3, 4, 5],
      mode: input.mode || 'all'
    };
    return { array: [1, 2, 3, 4, 5], mode: 'all' };
  }
  
  listToArray(head) {
    const result = [];
    const visited = new Set();
    let current = head;
    while (current && !visited.has(current)) {
      visited.add(current);
      result.push(current.val);
      current = current.next;
    }
    return result;
  }
  
  getNodeIndex(head, target) {
    let index = 0;
    let current = head;
    while (current) {
      if (current === target) return index;
      current = current.next;
      index++;
    }
    return -1;
  }
  
  demoTraversal(head, arr, steps) {
    steps.push(this.createStep({
      message: `Singly Linked List Traversal: [${arr.join(' → ')}]`,
      messageType: 'info',
      description: 'Each node has val and next pointer. Traverse by following next.',
      data: { nodes: this.listToArray(head).map((v, i) => ({ val: v, id: i })), type: 'list' }
    }));
    
    let current = head;
    let index = 0;
    
    while (current) {
      steps.push(this.createStep({
        message: `Visit node ${index}: val = ${current.val}`,
        messageType: 'info',
        data: { nodes: this.listToArray(head).map((v, i) => ({ val: v, id: i })), type: 'list' },
        pointers: { current: index }
      }));
      
      current = current.next;
      index++;
    }
    
    steps.push(this.createStep({
      message: `Traversal complete. Length = ${index}`,
      messageType: 'success',
      highlights: ['complete']
    }));
    
    return steps;
  }
  
  demoInsert(head, arr, steps) {
    steps.push(this.createStep({
      message: `Insert at position 2: value = 99`,
      messageType: 'info',
      description: 'Find prev node, adjust pointers: newNode.next = prev.next, prev.next = newNode'
    }));
    
    const newNode = { val: 99, next: null, id: 'new' };
    let prev = head;
    for (let i = 0; i < 1; i++) prev = prev.next; // position 2 = after 1st node
    
    steps.push(this.createStep({
      message: `Found prev node (${prev.val}). Link new node.`,
      messageType: 'info',
      data: { nodes: this.listToArray(head).map((v, i) => ({ val: v, id: i })), type: 'list' },
      pointers: { prev: 1, newNode: 'new' }
    }));
    
    newNode.next = prev.next;
    prev.next = newNode;
    
    steps.push(this.createStep({
      message: `Inserted! List: [${this.listToArray(head).join(' → ')}]`,
      messageType: 'success',
      highlights: ['complete'],
      data: { nodes: this.listToArray(head).map((v, i) => ({ val: v, id: i })), type: 'list' }
    }));
    
    return steps;
  }
  
  demoDelete(head, arr, steps) {
    steps.push(this.createStep({
      message: `Delete node with value 3`,
      messageType: 'info',
      description: 'Find prev node, bypass target: prev.next = target.next'
    }));
    
    let prev = head;
    while (prev.next && prev.next.val !== 3) prev = prev.next;
    
    steps.push(this.createStep({
      message: `Found prev (${prev.val}), target is ${prev.next?.val}`,
      messageType: 'info',
      data: { nodes: this.listToArray(head).map((v, i) => ({ val: v, id: i })), type: 'list' },
      pointers: { prev: this.getNodeIndex(head, prev), target: this.getNodeIndex(head, prev.next) }
    }));
    
    if (prev.next) prev.next = prev.next.next;
    
    steps.push(this.createStep({
      message: `Deleted! List: [${this.listToArray(head).join(' → ')}]`,
      messageType: 'success',
      highlights: ['complete'],
      data: { nodes: this.listToArray(head).map((v, i) => ({ val: v, id: i })), type: 'list' }
    }));
    
    return steps;
  }
  
  createStep(overrides = {}) {
    return {
      line: null,
      variables: {},
      data: null,
      pointers: {},
      message: '',
      messageType: 'info',
      output: '',
      highlights: [],
      description: '',
      metadata: {},
      ...overrides
    };
  }
  
  setVariable(name, value) {}
}

const singlyLinkedListGenerator = new SinglyLinkedListGenerator();

export function generateSinglyLinkedListSteps(input) {
  return singlyLinkedListGenerator.generate(input);
}

export { SinglyLinkedListGenerator };
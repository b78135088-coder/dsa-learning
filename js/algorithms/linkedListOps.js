/**
 * Linked List Operations - Step Generator
 * Reverse, Find Middle, Cycle Detection, Merge Two Sorted Lists
 */

class LinkedListGenerator {
  constructor() {
    this.nodes = [];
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
  
  formatVal(val) {
    if (val === null) return 'null';
    if (Array.isArray(val)) return `[${val.join(', ')}]`;
    if (typeof val === 'object') return JSON.stringify(val);
    if (typeof val === 'string') return `"${val}"`;
    return String(val);
  }
  
  getPointerColor(index) {
    const colors = ['#a855f7', '#f97316', '#06b6d4', '#eab308'];
    return colors[index % colors.length];
  }
  
  arrayToList(arr) {
    if (!arr || arr.length === 0) return null;
    const nodes = arr.map((val, i) => ({ val, next: null, id: i }));
    for (let i = 0; i < nodes.length - 1; i++) {
      nodes[i].next = nodes[i + 1];
    }
    return nodes[0];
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
  
  detectCycle(head) {
    const visited = new Set();
    let current = head;
    while (current) {
      if (visited.has(current)) return current;
      visited.add(current);
      current = current.next;
    }
    return null;
  }
  
  generate(input) {
    const steps = [];
    const { array, mode, array2 } = this.parseInput(input);
    
    if (mode === 'reverse' || !mode) {
      return this.generateReverse(array, steps);
    } else if (mode === 'middle') {
      return this.generateMiddle(array, steps);
    } else if (mode === 'cycle') {
      return this.generateCycleDetection(array, steps);
    } else if (mode === 'merge') {
      return this.generateMerge(array, array2, steps);
    }
    
    return steps;
  }
  
  parseInput(input) {
    if (Array.isArray(input)) {
      return { array: input, mode: 'reverse' };
    }
    return { 
      array: input.array || [1, 2, 3, 4, 5], 
      array2: input.array2 || [1, 3, 5, 7],
      mode: input.mode || 'reverse'
    };
  }
  
  createListNodes(arr) {
    const nodes = arr.map((val, i) => ({ 
      val, 
      next: null, 
      id: i,
      color: this.getPointerColor(i)
    }));
    for (let i = 0; i < nodes.length - 1; i++) {
      nodes[i].next = nodes[i + 1];
    }
    return nodes[0];
  }
  
  listToNodeArray(head) {
    const result = [];
    const visited = new Set();
    let current = head;
    while (current && !visited.has(current)) {
      visited.add(current);
      result.push({ ...current });
      current = current.next;
    }
    return result;
  }
  
  generateReverse(array, steps) {
    const head = this.createListNodes(array);
    const nodes = this.listToNodeArray(head);
    
    steps.push(this.createStep({
      message: `Starting Linked List Reverse on list: [${array.join(' → ')}]`,
      messageType: 'info',
      description: 'Iterative reversal: change next pointers to point to previous node',
      data: { nodes: this.listToNodeArray(head), type: 'list' }
    }));
    
    let prev = null;
    let curr = head;
    let iteration = 0;
    
    // Show initial state
    steps.push(this.createStep({
      message: `Initialize: prev = null, curr = head (${curr?.val})`,
      messageType: 'info',
      description: 'prev will become the new head as we reverse',
      data: { nodes: this.listToNodeArray(head), type: 'list' },
      pointers: { prev: null, curr: 0 }
    }));
    
    while (curr) {
      iteration++;
      const nextNode = curr.next;
      
      steps.push(this.createStep({
        message: `Iteration ${iteration}: Store next (${nextNode?.val ?? 'null'}), reverse curr.next to prev`,
        messageType: 'info',
        description: 'Save next before breaking the link',
        data: { nodes: this.listToNodeArray(head), type: 'list' },
        pointers: { prev: prev ? this.getNodeIndex(head, prev) : -1, curr: this.getNodeIndex(head, curr), next: nextNode ? this.getNodeIndex(head, nextNode) : -1 }
      }));
      
      // Reverse
      curr.next = prev;
      
      steps.push(this.createStep({
        message: `Reversed: ${curr.val} now points to ${prev?.val ?? 'null'}`,
        messageType: 'swap',
        description: 'Link direction changed',
        data: { nodes: this.listToNodeArray(head), type: 'list' },
        pointers: { prev: this.getNodeIndex(head, curr), curr: nextNode ? this.getNodeIndex(head, nextNode) : -1 }
      }));
      
      // Move forward
      prev = curr;
      curr = nextNode;
      
      if (curr) {
        steps.push(this.createStep({
          message: `Move: prev = ${prev.val}, curr = ${curr.val}`,
          messageType: 'info',
          description: 'Advance both pointers',
          data: { nodes: this.listToNodeArray(head), type: 'list' },
          pointers: { prev: this.getNodeIndex(head, prev), curr: this.getNodeIndex(head, curr) }
        }));
      }
    }
    
    steps.push(this.createStep({
      message: `Done! New head = ${prev?.val}. Reversed list: [${this.listToArray(prev).join(' → ')}]`,
      messageType: 'success',
      description: 'prev is now the head of reversed list',
      highlights: ['complete'],
      data: { nodes: this.listToNodeArray(prev), type: 'list' }
    }));
    
    steps[steps.length - 1].metadata = {
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      inPlace: true
    };
    
    return steps;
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
  
  generateMiddle(array, steps) {
    const head = this.createListNodes(array);
    
    steps.push(this.createStep({
      message: `Find Middle of Linked List: [${array.join(' → ')}]`,
      messageType: 'info',
      description: 'Slow and fast pointers: slow moves 1 step, fast moves 2 steps',
      data: { nodes: this.listToNodeArray(head), type: 'list' }
    }));
    
    let slow = head;
    let fast = head;
    let iteration = 0;
    
    steps.push(this.createStep({
      message: `Initialize: slow = head (${slow.val}), fast = head (${fast.val})`,
      messageType: 'info',
      data: { nodes: this.listToNodeArray(head), type: 'list' },
      pointers: { slow: 0, fast: 0 }
    }));
    
    while (fast && fast.next) {
      iteration++;
      slow = slow.next;
      fast = fast.next.next;
      
      steps.push(this.createStep({
        message: `Step ${iteration}: slow → ${slow.val}, fast → ${fast?.val ?? 'null'}`,
        messageType: 'info',
        description: 'Slow moves 1 step, fast moves 2 steps',
        data: { nodes: this.listToNodeArray(head), type: 'list' },
        pointers: { 
          slow: this.getNodeIndex(head, slow), 
          fast: fast ? this.getNodeIndex(head, fast) : -1 
        }
      }));
    }
    
    steps.push(this.createStep({
      message: `Middle found: ${slow.val} (index ${this.getNodeIndex(head, slow)})`,
      messageType: 'success',
      description: array.length % 2 === 0 
        ? 'Even length: slow at second middle (standard definition)' 
        : 'Odd length: slow at exact middle',
      highlights: ['complete'],
      data: { nodes: this.listToNodeArray(head), type: 'list' },
      pointers: { middle: this.getNodeIndex(head, slow) }
    }));
    
    steps[steps.length - 1].metadata = {
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)'
    };
    
    return steps;
  }
  
  generateCycleDetection(array, steps) {
    // Create a cycle for demonstration
    const head = this.createListNodes(array);
    let cycleStart = head;
    for (let i = 0; i < Math.min(2, array.length - 1); i++) {
      cycleStart = cycleStart.next;
    }
    // Find tail and connect to cycleStart
    let tail = head;
    while (tail.next) tail = tail.next;
    tail.next = cycleStart;
    
    steps.push(this.createStep({
      message: `Cycle Detection (Floyd's Tortoise and Hare)`,
      messageType: 'info',
      description: 'Slow moves 1 step, fast moves 2 steps. If they meet, cycle exists.',
      data: { nodes: this.listToNodeArray(head), type: 'list', hasCycle: true }
    }));
    
    let slow = head;
    let fast = head;
    let iteration = 0;
    
    steps.push(this.createStep({
      message: `Initialize: slow = head, fast = head`,
      messageType: 'info',
      data: { nodes: this.listToNodeArray(head), type: 'list', hasCycle: true },
      pointers: { slow: 0, fast: 0 }
    }));
    
    let met = false;
    while (fast && fast.next) {
      iteration++;
      slow = slow.next;
      fast = fast.next.next;
      
      steps.push(this.createStep({
        message: `Step ${iteration}: slow → ${slow.val}, fast → ${fast.val}`,
        messageType: 'info',
        description: 'Both pointers move forward',
        data: { nodes: this.listToNodeArray(head), type: 'list', hasCycle: true },
        pointers: { 
          slow: this.getNodeIndex(head, slow), 
          fast: this.getNodeIndex(head, fast) 
        }
      }));
      
      if (slow === fast) {
        met = true;
        steps.push(this.createStep({
          message: `Cycle detected! slow and fast met at ${slow.val}`,
          messageType: 'success',
          description: 'Pointers met, proving cycle exists',
          highlights: ['found'],
          data: { nodes: this.listToNodeArray(head), type: 'list', hasCycle: true },
          pointers: { meetingPoint: this.getNodeIndex(head, slow) }
        }));
        break;
      }
    }
    
    if (!met) {
      steps.push(this.createStep({
        message: 'No cycle detected. Fast reached end (null).',
        messageType: 'info',
        description: 'Fast pointer reached null, no cycle',
        data: { nodes: this.listToNodeArray(head), type: 'list', hasCycle: false }
      }));
    }
    
    steps[steps.length - 1].metadata = {
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      cycleDetected: met
    };
    
    return steps;
  }
  
  generateMerge(array1, array2, steps) {
    const head1 = this.createListNodes(array1);
    const head2 = this.createListNodes(array2);
    
    steps.push(this.createStep({
      message: `Merge Two Sorted Lists: [${array1.join(' → ')}] and [${array2.join(' → ')}]`,
      messageType: 'info',
      description: 'Compare heads, take smaller, advance that list. Use dummy head for result.',
      data: { 
        nodes1: this.listToNodeArray(head1), 
        nodes2: this.listToNodeArray(head2),
        type: 'merge'
      }
    }));
    
    const dummy = { val: 'dummy', next: null };
    let tail = dummy;
    let p1 = head1, p2 = head2;
    let iteration = 0;
    
    steps.push(this.createStep({
      message: `Initialize: dummy head, tail = dummy, p1 = ${p1?.val}, p2 = ${p2?.val}`,
      messageType: 'info',
      data: { nodes1: this.listToNodeArray(head1), nodes2: this.listToNodeArray(head2), result: [dummy], type: 'merge' },
      pointers: { p1: 0, p2: 0 }
    }));
    
    while (p1 && p2) {
      iteration++;
      
      if (p1.val <= p2.val) {
        steps.push(this.createStep({
          message: `Compare: ${p1.val} <= ${p2.val}, take ${p1.val} from list1`,
          messageType: 'comparison',
          data: { nodes1: this.listToNodeArray(head1), nodes2: this.listToNodeArray(head2), result: this.getResultList(dummy), type: 'merge' },
          pointers: { p1: this.getNodeIndex(head1, p1), p2: this.getNodeIndex(head2, p2) }
        }));
        
        tail.next = p1;
        p1 = p1.next;
        tail = tail.next;
      } else {
        steps.push(this.createStep({
          message: `Compare: ${p1.val} > ${p2.val}, take ${p2.val} from list2`,
          messageType: 'comparison',
          data: { nodes1: this.listToNodeArray(head1), nodes2: this.listToNodeArray(head2), result: this.getResultList(dummy), type: 'merge' },
          pointers: { p1: this.getNodeIndex(head1, p1), p2: this.getNodeIndex(head2, p2) }
        }));
        
        tail.next = p2;
        p2 = p2.next;
        tail = tail.next;
      }
      
      steps.push(this.createStep({
        message: `Added ${tail.val} to merged list. Result: ${this.getResultList(dummy).join(' → ')}`,
        messageType: 'info',
        data: { nodes1: this.listToNodeArray(head1), nodes2: this.listToNodeArray(head2), result: this.getResultList(dummy), type: 'merge' },
        pointers: { p1: p1 ? this.getNodeIndex(head1, p1) : -1, p2: p2 ? this.getNodeIndex(head2, p2) : -1 }
      }));
    }
    
    // Append remaining
    const remaining = p1 || p2;
    const remName = p1 ? 'list1' : 'list2';
    
    if (remaining) {
      steps.push(this.createStep({
        message: `Append remaining ${remName}: ${remaining.val}...`,
        messageType: 'info',
        data: { nodes1: this.listToNodeArray(head1), nodes2: this.listToNodeArray(head2), result: this.getResultList(dummy), type: 'merge' }
      }));
      
      tail.next = remaining;
    }
    
    steps.push(this.createStep({
      message: `Merged complete! Result: [${this.getResultList(dummy).join(' → ')}]`,
      messageType: 'success',
      highlights: ['complete'],
      data: { result: this.getResultList(dummy), type: 'merge' }
    }));
    
    steps[steps.length - 1].metadata = {
      timeComplexity: 'O(m + n)',
      spaceComplexity: 'O(1)',
      inPlace: true
    };
    
    return steps;
  }
  
  getResultList(dummy) {
    const result = [];
    let current = dummy.next;
    while (current) {
      result.push(current.val);
      current = current.next;
    }
    return result;
  }
}

const linkedListGenerator = new LinkedListGenerator();

export function generateLinkedListSteps(input) {
  return linkedListGenerator.generate(input);
}

export { LinkedListGenerator };
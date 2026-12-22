/**
 * Queue Operations Step Generator
 * Enqueue, Dequeue, Front, Circular Queue, Sliding Window Maximum
 */

class QueueGenerator {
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
  
  // Version constant to verify module loading
  static VERSION = '2024.12.22.3';
  
  generate(input) {
    const steps = [];
    
    // Detect sliding window max directly from input structure
    let array = null;
    let k = null;
    
    if (input) {
      // Check for object with array and k (from lesson defaultInput)
      if (input.array && typeof input.k === 'number' && Array.isArray(input.array)) {
        array = input.array;
        k = input.k;
        console.log('[QueueGenerator.generate v' + QueueGenerator.VERSION + '] Detected slidingMax from object input');
      } 
      // Check for [array, k] format
      else if (Array.isArray(input) && input.length === 2 && Array.isArray(input[0]) && typeof input[1] === 'number') {
        array = input[0];
        k = input[1];
        console.log('[QueueGenerator.generate v' + QueueGenerator.VERSION + '] Detected slidingMax from [array, k] format');
      } 
      // Check for array of numbers (basic queue)
      else if (Array.isArray(input) && input.every(x => typeof x === 'number')) {
        console.log('[QueueGenerator.generate v' + QueueGenerator.VERSION + '] Detected basic queue from number array');
        return this.demoBasicQueue(['enqueue 1', 'enqueue 2', 'enqueue 3', 'dequeue', 'front'], steps);
      }
    }
    
    if (array && typeof k === 'number' && Array.isArray(array)) {
      console.log('[QueueGenerator.generate v' + QueueGenerator.VERSION + '] Calling demoSlidingWindowMax');
      return this.demoSlidingWindowMax(array, k, steps);
    }
    
    // Fallback to parseInput for other modes
    const { operations, mode } = this.parseInput(input);
    if (mode === 'circular') {
      return this.demoCircularQueue(operations, steps);
    } else {
      return this.demoBasicQueue(operations, steps);
    }
  }
  
  parseInput(input) {
    // Handle array with [array, k] format for sliding window max
    if (Array.isArray(input) && input.length === 2 && Array.isArray(input[0]) && typeof input[1] === 'number') {
      return { array: input[0], k: input[1], mode: 'slidingMax' };
    }
    // Handle array of numbers (default input from lesson page for basic queue)
    if (Array.isArray(input) && input.every(x => typeof x === 'number')) {
      return { operations: ['enqueue 1', 'enqueue 2', 'enqueue 3', 'dequeue', 'front'], mode: 'basic' };
    }
    // Handle array of strings (operations)
    if (Array.isArray(input) && input.every(x => typeof x === 'string')) {
      return { operations: input, mode: 'basic' };
    }
    // Handle object with array+k for slidingMax
    if (typeof input === 'object' && input !== null) {
      if (input.array && typeof input.k === 'number') {
        return { array: input.array, k: input.k, mode: 'slidingMax' };
      }
      return { 
        operations: input.operations, 
        mode: input.mode || 'basic',
        array: input.array,
        k: input.k
      };
    }
    return { operations: ['enqueue 1', 'enqueue 2', 'enqueue 3', 'dequeue', 'front'], mode: 'basic' };
  }
  
  demoBasicQueue(ops, steps) {
    const queue = [];
    
    steps.push(this.createStep({
      message: `Queue Operations Demo`,
      messageType: 'info',
      description: 'FIFO (First In, First Out). enqueue (rear), dequeue (front), front, size'
    }));
    
    ops.forEach((op, i) => {
      const parts = op.split(' ');
      const cmd = parts[0].toLowerCase();
      const val = parts[1] ? parseInt(parts[1]) : null;
      
      if (cmd === 'enqueue') {
        queue.push(val);
        steps.push(this.createStep({
          message: `enqueue(${val}) → Queue: [${queue.join(' ← ')}] (front ← rear)`,
          messageType: 'info',
          description: `Added ${val} to rear`,
          variables: { queue: [...queue] },
          data: { array: [...queue], type: 'array' }
        }));
      } else if (cmd === 'dequeue') {
        if (queue.length === 0) {
          steps.push(this.createStep({
            message: `dequeue() → Queue empty! Underflow`,
            messageType: 'danger'
          }));
        } else {
          const removed = queue.shift();
          steps.push(this.createStep({
            message: `dequeue() → ${removed} removed. Queue: [${queue.join(' ← ')}]`,
            messageType: 'success',
            description: `Removed from front`,
            variables: { queue: [...queue] },
            data: { array: [...queue], type: 'array' }
          }));
        }
      } else if (cmd === 'front') {
        steps.push(this.createStep({
          message: `front() → Front: ${queue[0] || 'empty'}`,
          messageType: 'info',
          description: 'View front without removing',
          variables: { queue: [...queue] },
          data: { array: [...queue], type: 'array' }
        }));
      }
    });
    
    return steps;
  }
  
  demoCircularQueue(ops, steps) {
    const capacity = 5;
    const queue = new Array(capacity).fill(null);
    let front = 0, rear = 0, size = 0;
    
    steps.push(this.createStep({
      message: `Circular Queue (capacity ${capacity})`,
      messageType: 'info',
      description: 'Array-based queue with wrap-around. front and rear pointers move circularly.'
    }));
    
    ops.forEach((op, i) => {
      const parts = op.split(' ');
      const cmd = parts[0].toLowerCase();
      const val = parts[1] ? parseInt(parts[1]) : null;
      
      if (cmd === 'enqueue') {
        if (size === capacity) {
          steps.push(this.createStep({
            message: `enqueue(${val}) → FULL! Cannot add`,
            messageType: 'danger',
            description: `Size (${size}) == Capacity (${capacity})`
          }));
        } else {
          queue[rear] = val;
          rear = (rear + 1) % capacity;
          size++;
          steps.push(this.createStep({
            message: `enqueue(${val}) → rear=${rear}, size=${size}. Queue: [${this.getQueueElements(queue, front, size, capacity).join(' ← ')}]`,
            messageType: 'info',
            description: `Added at rear, rear wraps to 0 if needed`
          }));
        }
      } else if (cmd === 'dequeue') {
        if (size === 0) {
          steps.push(this.createStep({
            message: `dequeue() → EMPTY!`,
            messageType: 'danger'
          }));
        } else {
          const removed = queue[front];
          queue[front] = null;
          front = (front + 1) % capacity;
          size--;
          steps.push(this.createStep({
            message: `dequeue() → ${removed} removed. front=${front}, size=${size}. Queue: [${this.getQueueElements(queue, front, size, capacity).join(' ← ')}]`,
            messageType: 'success',
            description: `Removed from front, front moves`
          }));
        }
      }
    });
    
    return steps;
  }
  
  getQueueElements(arr, front, size, capacity) {
    const result = [];
    for (let i = 0; i < size; i++) {
      result.push(arr[(front + i) % capacity]);
    }
    return result;
  }
  
  demoSlidingWindowMax(arr, k, steps) {
    if (!arr || !k) {
      arr = [1, 3, -1, -3, 5, 3, 6, 7];
      k = 3;
    }
    
    const deque = []; // stores indices
    const result = [];
    
    steps.push(this.createStep({
      message: `Sliding Window Maximum: arr=[${arr.join(', ')}], k=${k}`,
      messageType: 'info',
      description: 'Monotonic decreasing deque. Front always has max of current window.'
    }));
    
    for (let i = 0; i < arr.length; i++) {
      this.setVariable('i', i);
      this.setVariable('k', k);
      
      // Remove indices outside window
      while (deque.length > 0 && deque[0] <= i - k) {
        const removed = deque.shift();
        steps.push(this.createStep({
          message: `Index ${i}: Remove ${removed} (out of window [${i-k+1}..${i}])`,
          messageType: 'info',
          description: `Deque: [${deque.join(', ')}]`
        }));
      }
      
      // Remove smaller elements from rear
      while (deque.length > 0 && arr[deque[deque.length-1]] < arr[i]) {
        const removed = deque.pop();
        steps.push(this.createStep({
          message: `Index ${i}: arr[${removed}]=${arr[removed]} < ${arr[i]} → pop from rear`,
          messageType: 'info',
          description: `Maintain decreasing order. Deque: [${deque.join(', ')}]`
        }));
      }
      
      deque.push(i);
      steps.push(this.createStep({
        message: `Index ${i}: Add ${i} (value ${arr[i]}). Deque: [${deque.join(', ')}]`,
        messageType: 'info',
        description: `Front has max of window [${i-k+1}..${i}]`
      }));
      
      // Record result when window is complete
      if (i >= k - 1) {
        const max = arr[deque[0]];
        result.push(max);
        steps.push(this.createStep({
          message: `Window [${i-k+1}..${i}]: Max = ${max} (at index ${deque[0]})`,
          messageType: 'success',
          description: `Result so far: [${result.join(', ')}]`
        }));
      }
    }
    
    steps.push(this.createStep({
      message: `All window maximums: [${result.join(', ')}]`,
      messageType: 'success',
      highlights: ['complete']
    }));
    
    return steps;
  }
  
  setVariable(name, value) {
    // For tracking in steps
  }
}

const queueGenerator = new QueueGenerator();

export function generateQueueSteps(input) {
  return queueGenerator.generate(input);
}

export { QueueGenerator };
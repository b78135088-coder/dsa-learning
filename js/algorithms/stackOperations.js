/**
 * Stack Operations Step Generator
 * Push, Pop, Peek, Balanced Parentheses
 */

class StackGenerator {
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
    const { operations, mode } = this.parseInput(input);
    
    if (mode === 'balanced' || !mode) {
      return this.demoBalancedParentheses(operations || '({[]})', steps);
    } else if (mode === 'basic') {
      return this.demoBasicStack(operations || ['push 1', 'push 2', 'push 3', 'pop', 'peek'], steps);
    } else if (mode === 'nextGreater') {
      return this.demoNextGreaterElement(operations || [4, 5, 2, 25], steps);
    }
    return this.demoBalancedParentheses(operations, steps);
  }
  
  parseInput(input) {
    // Handle array of numbers for nextGreater mode
    if (Array.isArray(input) && input.every(x => typeof x === 'number')) {
      // Check if the mode should be nextGreater (based on topic slug or array length)
      return { operations: input, mode: 'nextGreater' };
    }
    // Handle array of strings (operations)
    if (Array.isArray(input) && input.every(x => typeof x === 'string')) {
      return { operations: input, mode: 'basic' };
    }
    if (typeof input === 'string') {
      if (/push|pop|peek/.test(input)) return { operations: input.split(',').map((s) => s.trim()).filter(Boolean), mode: 'basic' };
      return { operations: input, mode: 'balanced' };
    }
    if (typeof input === 'object' && input !== null) return { operations: input.operations, mode: input.mode || 'balanced' };
    return { operations: '({[]})', mode: 'balanced' };
  }
  
  demoBalancedParentheses(str, steps) {
    const stack = [];
    const pairs = { ')': '(', '}': '{', ']': '[' };
    
    steps.push(this.createStep({
      message: `Check balanced parentheses: "${str}"`,
      messageType: 'info',
      description: 'Push opening brackets. Pop and match for closing brackets.'
    }));
    
    for (let i = 0; i < str.length; i++) {
      const char = str[i];
      const isOpening = '({['.includes(char);
      
      this.setVariable('index', i);
      this.setVariable('char', char);
      
      if (isOpening) {
        stack.push({ char, index: i });
        steps.push(this.createStep({
          message: `Index ${i}: '${char}' is opening → push to stack`,
          messageType: 'info',
          description: `Stack: [${stack.map(s => s.char).join(', ')}] (top at right)`
        }));
      } else {
        if (stack.length === 0) {
          steps.push(this.createStep({
            message: `Index ${i}: '${char}' closing but stack empty → UNBALANCED`,
            messageType: 'danger',
            description: 'No matching opening bracket',
            highlights: ['error']
          }));
          return steps;
        }
        
        const top = stack.pop();
        const expected = pairs[char];
        
        if (top.char !== expected) {
          steps.push(this.createStep({
            message: `Index ${i}: '${char}' matches '${top.char}'? Expected '${expected}' → UNBALANCED`,
            messageType: 'danger',
            description: `Mismatch: got ${top.char}, expected ${expected}`,
            highlights: ['error']
          }));
          return steps;
        }
        
        steps.push(this.createStep({
          message: `Index ${i}: '${char}' matches '${top.char}' → pop`,
          messageType: 'success',
          description: `Stack: [${stack.map(s => s.char).join(', ') || 'empty'}]`
        }));
      }
    }
    
    if (stack.length > 0) {
      steps.push(this.createStep({
        message: `End of string but stack not empty: [${stack.map(s => s.char).join(', ')}] → UNBALANCED`,
        messageType: 'danger',
        description: 'Unmatched opening brackets remain'
      }));
    } else {
      steps.push(this.createStep({
        message: `All matched! String "${str}" is BALANCED`,
        messageType: 'success',
        highlights: ['complete']
      }));
    }
    
    return steps;
  }
  
  demoBasicStack(ops, steps) {
    const stack = [];
    
    steps.push(this.createStep({
      message: `Stack Operations Demo`,
      messageType: 'info',
      description: 'LIFO (Last In, First Out). push, pop, peek, size'
    }));
    
    ops.forEach((op, i) => {
      const parts = op.split(' ');
      const cmd = parts[0].toLowerCase();
      const val = parts[1] ? parseInt(parts[1]) : null;
      
      if (cmd === 'push') {
        stack.push(val);
        steps.push(this.createStep({
          message: `push(${val}) → Stack: [${stack.join(', ')}]`,
          messageType: 'info',
          description: `Added ${val} to top`,
          variables: { stack: [...stack] },
          data: { array: [...stack], type: 'array' }
        }));
      } else if (cmd === 'pop') {
        if (stack.length === 0) {
          steps.push(this.createStep({
            message: `pop() → Stack empty! Underflow`,
            messageType: 'danger'
          }));
        } else {
          const popped = stack.pop();
          steps.push(this.createStep({
            message: `pop() → ${popped} removed. Stack: [${stack.join(', ')}]`,
            messageType: 'success',
            description: `Removed top element`,
            variables: { stack: [...stack] },
            data: { array: [...stack], type: 'array' }
          }));
        }
      } else if (cmd === 'peek') {
        steps.push(this.createStep({
          message: `peek() → Top: ${stack[stack.length-1] || 'empty'}`,
          messageType: 'info',
          description: 'View top without removing',
          variables: { stack: [...stack] },
          data: { array: [...stack], type: 'array' }
        }));
      }
    });
    
    return steps;
  }
  
  demoNextGreaterElement(arr, steps) {
    const stack = []; // stores indices
    const result = new Array(arr.length).fill(-1);
    
    steps.push(this.createStep({
      message: `Next Greater Element for [${arr.join(', ')}]`,
      messageType: 'info',
      description: 'Monotonic decreasing stack. For each element, pop smaller elements - they found their NGE.'
    }));
    
    for (let i = 0; i < arr.length; i++) {
      this.setVariable('i', i);
      this.setVariable('current', arr[i]);
      
      steps.push(this.createStep({
        message: `Index ${i}: value = ${arr[i]}`,
        messageType: 'info',
        description: `Stack (indices): [${stack.join(', ')}]`
      }));
      
      while (stack.length > 0 && arr[stack[stack.length-1]] < arr[i]) {
        const idx = stack.pop();
        result[idx] = arr[i];
        
        steps.push(this.createStep({
          message: `arr[${idx}] = ${arr[idx]} < ${arr[i]} → NGE for index ${idx} is ${arr[i]}`,
          messageType: 'success',
          description: `Pop index ${idx}, its next greater is ${arr[i]}`
        }));
      }
      
      stack.push(i);
    }
    
    steps.push(this.createStep({
      message: `Remaining indices [${stack.join(', ')}] have no NGE → -1`,
      messageType: 'info',
      description: `Final result: [${result.join(', ')}]`,
      highlights: ['complete']
    }));
    
    return steps;
  }
  
  setVariable(name, value) {
    // For tracking in steps
  }
}

const stackGenerator = new StackGenerator();

export function generateStackSteps(input) {
  return stackGenerator.generate(input);
}

export { StackGenerator };
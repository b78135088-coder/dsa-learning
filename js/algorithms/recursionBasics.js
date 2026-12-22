/**
 * Recursion Basics Step Generator
 * Demonstrates: factorial, fibonacci, call stack visualization
 */

class RecursionGenerator {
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
  
  generate(input) {
    const steps = [];
    const { n, mode } = this.parseInput(input);
    
    if (mode === 'factorial' || !mode) {
      return this.demoFactorial(n, steps);
    } else if (mode === 'fibonacci') {
      return this.demoFibonacci(n, steps);
    } else if (mode === 'sumArray') {
      return this.demoSumArray(input.array || [1,2,3,4,5], steps);
    }
    return this.demoFactorial(n, steps);
  }
  
  parseInput(input) {
    if (typeof input === 'number') return { n: input, mode: 'factorial' };
    if (typeof input === 'object') return { n: input.n || 5, mode: input.mode || 'factorial' };
    return { n: 5, mode: 'factorial' };
  }
  
  demoFactorial(n, steps) {
    steps.push(this.createStep({
      message: `Factorial(${n}) using recursion`,
      messageType: 'info',
      description: 'n! = n × (n-1)!. Base case: 0! = 1'
    }));
    
    const callStack = [];
    let result = this.factorialRecursive(n, 0, callStack, steps);
    
    steps.push(this.createStep({
      message: `Factorial(${n}) = ${result}`,
      messageType: 'success',
      description: `Call stack unwound. Final result computed.`,
      highlights: ['complete'],
      variables: { result, callStack: [] }
    }));
    
    steps[steps.length - 1].metadata = {
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n) call stack',
      note: 'Each call waits for recursive call to return'
    };
    
    return steps;
  }
  
  factorialRecursive(n, depth, callStack, steps) {
    const indent = '  '.repeat(depth);
    const callInfo = { n, depth, status: 'entered' };
    callStack.push(callInfo);
    
    steps.push(this.createStep({
      message: `${indent}factorial(${n}) called`,
      messageType: 'info',
      description: depth === 0 ? 'Initial call' : `Recursive call from factorial(${n+1})`,
      variables: { callStack: [...callStack].map(c => `factorial(${c.n})`) }
    }));
    
    if (n <= 1) {
      callInfo.status = 'base case';
      callInfo.returnValue = 1;
      
      steps.push(this.createStep({
        message: `${indent}Base case: factorial(${n}) = 1`,
        messageType: 'success',
        description: 'Base case reached. Return 1.',
        variables: { callStack: [...callStack].map(c => `factorial(${c.n})${c.returnValue !== undefined ? ' → ' + c.returnValue : ''}`) }
      }));
      
      callStack.pop();
      return 1;
    }
    
    const recursiveResult = this.factorialRecursive(n - 1, depth + 1, callStack, steps);
    const result = n * recursiveResult;
    
    callInfo.status = 'returning';
    callInfo.returnValue = result;
    
    steps.push(this.createStep({
      message: `${indent}factorial(${n}) = ${n} × ${recursiveResult} = ${result}`,
      messageType: 'success',
      description: `Multiply ${n} by result of factorial(${n-1})`,
      variables: { callStack: [...callStack].map(c => `factorial(${c.n})${c.returnValue !== undefined ? ' → ' + c.returnValue : ''}`) }
    }));
    
    callStack.pop();
    return result;
  }
  
  demoFibonacci(n, steps) {
    steps.push(this.createStep({
      message: `Fibonacci(${n}) using naive recursion`,
      messageType: 'info',
      description: 'F(n) = F(n-1) + F(n-2). Base: F(0)=0, F(1)=1. Exponential time!'
    }));
    
    const callStack = [];
    let result = this.fibRecursive(n, 0, callStack, steps);
    
    steps.push(this.createStep({
      message: `Fibonacci(${n}) = ${result}`,
      messageType: 'success',
      highlights: ['complete']
    }));
    
    return steps;
  }
  
  fibRecursive(n, depth, callStack, steps) {
    const indent = '  '.repeat(depth);
    callStack.push({ n, depth });
    
    steps.push(this.createStep({
      message: `${indent}fib(${n}) called`,
      messageType: 'info',
      variables: { callStack: [...callStack].map(c => `fib(${c.n})`) }
    }));
    
    if (n <= 1) {
      steps.push(this.createStep({
        message: `${indent}Base case: fib(${n}) = ${n}`,
        messageType: 'success',
        variables: { callStack: [...callStack].map(c => `fib(${c.n})`) }
      }));
      callStack.pop();
      return n;
    }
    
    const a = this.fibRecursive(n - 1, depth + 1, callStack, steps);
    const b = this.fibRecursive(n - 2, depth + 1, callStack, steps);
    const result = a + b;
    
    steps.push(this.createStep({
      message: `${indent}fib(${n}) = ${a} + ${b} = ${result}`,
      messageType: 'success',
      variables: { callStack: [...callStack].map(c => `fib(${c.n})`) }
    }));
    
    callStack.pop();
    return result;
  }
  
  demoSumArray(array, steps) {
    steps.push(this.createStep({
      message: `Sum array [${array.join(', ')}] recursively`,
      messageType: 'info',
      description: 'sum(arr, i) = arr[i] + sum(arr, i+1). Base: i == length → 0'
    }));
    
    const callStack = [];
    let result = this.sumArrayRecursive(array, 0, callStack, steps);
    
    steps.push(this.createStep({
      message: `Sum = ${result}`,
      messageType: 'success',
      highlights: ['complete']
    }));
    
    return steps;
  }
  
  sumArrayRecursive(arr, index, callStack, steps) {
    const indent = '  '.repeat(callStack.length);
    callStack.push({ index, value: arr[index] });
    
    steps.push(this.createStep({
      message: `${indent}sum(arr, ${index}) called`,
      messageType: 'info',
      variables: { callStack: [...callStack].map(c => `sum(${c.index})`) }
    }));
    
    if (index >= arr.length) {
      steps.push(this.createStep({
        message: `${indent}Base case: index ${index} >= length ${arr.length}, return 0`,
        messageType: 'success',
        variables: { callStack: [...callStack].map(c => `sum(${c.index})`) }
      }));
      callStack.pop();
      return 0;
    }
    
    const rest = this.sumArrayRecursive(arr, index + 1, callStack, steps);
    const result = arr[index] + rest;
    
    steps.push(this.createStep({
      message: `${indent}sum(${index}) = ${arr[index]} + ${rest} = ${result}`,
      messageType: 'success',
      variables: { callStack: [...callStack].map(c => `sum(${c.index})`) }
    }));
    
    callStack.pop();
    return result;
  }
}

const recursionGenerator = new RecursionGenerator();

export function generateRecursionSteps(input) {
  return recursionGenerator.generate(input);
}

export { RecursionGenerator };
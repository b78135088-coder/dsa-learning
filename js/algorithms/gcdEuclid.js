/**
 * GCD - Euclid's Algorithm Step Generator
 */

import { ArrayStepGenerator } from '../player.js';

class GcdEuclidGenerator extends ArrayStepGenerator {
  generate(input) {
    this.init(input);
    const steps = [];
    const { a, b } = this.parseInput(input);
    
    let num1 = Math.abs(a);
    let num2 = Math.abs(b);
    
    steps.push(this.snapshot({
      message: `Finding GCD of ${a} and ${b} using Euclid's Algorithm`,
      messageType: 'info',
      description: 'GCD(a,b) = GCD(b, a mod b). Repeat until b = 0, then a is the GCD.'
    }));
    
    this.setVariable('a', num1);
    this.setVariable('b', num2);
    
    steps.push(this.snapshot({
      message: `Start: a = ${num1}, b = ${num2}`,
      messageType: 'info',
      description: 'Use absolute values since GCD is always positive'
    }));
    
    let iteration = 0;
    while (num2 !== 0) {
      iteration++;
      const remainder = num1 % num2;
      
      this.setVariable('remainder', remainder);
      this.setVariable('iteration', iteration);
      
      steps.push(this.snapshot({
        message: `Step ${iteration}: ${num1} % ${num2} = ${remainder}`,
        messageType: 'comparison',
        description: `Compute remainder. a becomes ${num2}, b becomes ${remainder}`
      }));
      
      if (remainder === 0) {
        steps.push(this.snapshot({
          message: `Remainder is 0. GCD = ${num2}`,
          messageType: 'success',
          description: `Algorithm terminates. The last non-zero remainder (${num2}) is the GCD.`,
          highlights: ['complete']
        }));
        this.setVariable('gcd', num2);
        break;
      }
      
      num1 = num2;
      num2 = remainder;
      this.setVariable('a', num1);
      this.setVariable('b', num2);
      
      steps.push(this.snapshot({
        message: `Update: a = ${num1}, b = ${num2}. Continue...`,
        messageType: 'info',
        description: 'Replace (a,b) with (b, remainder) and repeat'
      }));
    }
    
    if (num2 === 0 && iteration === 0) {
      steps.push(this.snapshot({
        message: `GCD(${a}, ${b}) = ${Math.max(Math.abs(a), Math.abs(b))}`,
        messageType: 'success',
        description: 'One number was 0. GCD(0, x) = |x|.',
        highlights: ['complete']
      }));
    }
    
    steps[steps.length - 1].metadata = {
      timeComplexity: 'O(log min(a,b))',
      spaceComplexity: 'O(1)',
      property: 'GCD(a,b) = GCD(b, a mod b)'
    };
    
    return steps;
  }
  
  parseInput(input) {
    if (Array.isArray(input) && input.length >= 2) {
      return { a: input[0], b: input[1] };
    }
    if (typeof input === 'object' && input.a !== undefined) {
      return { a: input.a, b: input.b };
    }
    return { a: 48, b: 18 };
  }
}

const gcdEuclidGenerator = new GcdEuclidGenerator();

export function generateGcdEuclidSteps(input) {
  return gcdEuclidGenerator.generate(input);
}

export { GcdEuclidGenerator };
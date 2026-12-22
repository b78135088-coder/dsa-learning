/**
 * Modular Arithmetic - Modular Exponentiation Step Generator
 */

import { ArrayStepGenerator } from '../player.js';

class ModularArithmeticGenerator extends ArrayStepGenerator {
  generate(input) {
    this.init(input);
    const steps = [];
    const { base, exp, mod, operation } = this.parseInput(input);
    
    if (operation === 'modexp' || !operation) {
      return this.demoModularExponentiation(base, exp, mod, steps);
    } else if (operation === 'modprops') {
      return this.demoModularProperties(base, exp, mod, steps);
    }
    return this.demoModularExponentiation(base, exp, mod, steps);
  }
  
  parseInput(input) {
    if (Array.isArray(input) && input.length >= 3) {
      return { base: input[0], exp: input[1], mod: input[2], operation: 'modexp' };
    }
    if (typeof input === 'object') {
      return { 
        base: input.base || 2, 
        exp: input.exp || 10, 
        mod: input.mod || 1000,
        operation: input.operation || 'modexp'
      };
    }
    return { base: 2, exp: 10, mod: 1000, operation: 'modexp' };
  }
  
  demoModularExponentiation(base, exp, mod, steps) {
    steps.push(this.snapshot({
      message: `Compute ${base}^${exp} mod ${mod} using fast exponentiation`,
      messageType: 'info',
      description: 'Repeated squaring: O(log exp) multiplications instead of O(exp)'
    }));
    
    let result = 1;
    let b = base % mod;
    let e = exp;
    
    this.setVariable('result', result);
    this.setVariable('base', b);
    this.setVariable('exp', e);
    this.setVariable('mod', mod);
    
    steps.push(this.snapshot({
      message: `Initialize: result = 1, base = ${base} % ${mod} = ${b}, exp = ${exp} (binary: ${exp.toString(2)})`,
      messageType: 'info',
      description: 'Reduce base modulo mod first. Process exponent bits from LSB to MSB.'
    }));
    
    let iteration = 0;
    while (e > 0) {
      iteration++;
      const bit = e & 1;
      
      this.setVariable('iteration', iteration);
      this.setVariable('currentBit', bit);
      this.setPointer('exp', e, `exp=${e}`);
      
      steps.push(this.snapshot({
        message: `Iteration ${iteration}: exp = ${e} (binary ${e.toString(2)}), LSB = ${bit}`,
        messageType: 'info',
        description: `Check if current bit is 1 (${bit === 1 ? 'YES' : 'NO'})`
      }));
      
      if (bit === 1) {
        const oldResult = result;
        result = (result * b) % mod;
        this.setVariable('result', result);
        
        steps.push(this.snapshot({
          message: `Bit is 1: result = (${oldResult} * ${b}) % ${mod} = ${result}`,
          messageType: 'success',
          description: 'Multiply result by current base power'
        }));
      } else {
        steps.push(this.snapshot({
          message: `Bit is 0: skip multiplication, result stays ${result}`,
          messageType: 'info',
          description: 'Do not multiply when bit is 0'
        }));
      }
      
      const oldBase = b;
      b = (b * b) % mod;
      this.setVariable('base', b);
      this.setVariable('exp', e >> 1);
      
      steps.push(this.snapshot({
        message: `Square base: ${oldBase}² % ${mod} = ${b}. Shift exp: ${e} >> 1 = ${e >> 1}`,
        messageType: 'info',
        description: 'Square base for next bit, shift exponent right'
      }));
      
      e >>= 1;
    }
    
    steps.push(this.snapshot({
      message: `${base}^${exp} mod ${mod} = ${result}`,
      messageType: 'success',
      description: `Verified: ${base}^${exp} = ${Math.pow(base, exp).toLocaleString()}, ${Math.pow(base, exp) % mod} = ${result}`,
      highlights: ['complete']
    }));
    
    steps[steps.length - 1].metadata = {
      timeComplexity: 'O(log exp)',
      spaceComplexity: 'O(1)',
      method: 'Exponentiation by squaring'
    };
    
    return steps;
  }
  
  demoModularProperties(base, exp, mod, steps) {
    steps.push(this.snapshot({
      message: `Modular Arithmetic Properties Demo`,
      messageType: 'info',
      description: '(a + b) % m = ((a % m) + (b % m)) % m'
    }));
    
    // Property 1: Addition
    const a = 17, b = 23, m = 10;
    const lhs1 = (a + b) % m;
    const rhs1 = ((a % m) + (b % m)) % m;
    
    steps.push(this.snapshot({
      message: `(${a} + ${b}) % ${m} = ${lhs1} == (${a%m} + ${b%m}) % ${m} = ${rhs1}`,
      messageType: lhs1 === rhs1 ? 'success' : 'info',
      description: 'Addition property verified'
    }));
    
    // Property 2: Multiplication
    const lhs2 = (a * b) % m;
    const rhs2 = ((a % m) * (b % m)) % m;
    
    steps.push(this.snapshot({
      message: `(${a} × ${b}) % ${m} = ${lhs2} == (${a%m} × ${b%m}) % ${m} = ${rhs2}`,
      messageType: lhs2 === rhs2 ? 'success' : 'info',
      description: 'Multiplication property verified'
    }));
    
    // Property 3: Exponentiation
    steps.push(this.snapshot({
      message: `a^(b+c) % m = ((a^b % m) * (a^c % m)) % m`,
      messageType: 'info',
      description: 'This enables fast modular exponentiation by repeated squaring'
    }));
    
    return steps;
  }
}

const modularArithmeticGenerator = new ModularArithmeticGenerator();

export function generateModularArithmeticSteps(input) {
  return modularArithmeticGenerator.generate(input);
}

export { ModularArithmeticGenerator };
/**
 * Bit Operations Step Generator
 * Covers: check odd/even, get/set/clear/toggle bit, count set bits, isolate lowest set bit
 */

import { ArrayStepGenerator } from '../player.js';

class BitOperationsGenerator extends ArrayStepGenerator {
  generate(input) {
    this.init(input);
    const steps = [];
    const { n, operation, bitPos } = this.parseInput(input);
    
    this.array = this.numberToBits(n);
    this.setVariable('n', n);
    this.setVariable('binary', this.array.join(''));
    
    steps.push(this.snapshot({
      message: `Bit Operations on n = ${n} (binary: ${this.array.join('')})`,
      messageType: 'info',
      description: 'Demonstrating common bit manipulation tricks'
    }));
    
    switch (operation) {
      case 'isOdd':
        return this.demoIsOdd(n, steps);
      case 'getBit':
        return this.demoGetBit(n, bitPos, steps);
      case 'setBit':
        return this.demoSetBit(n, bitPos, steps);
      case 'clearBit':
        return this.demoClearBit(n, bitPos, steps);
      case 'toggleBit':
        return this.demoToggleBit(n, bitPos, steps);
      case 'countBits':
        return this.demoCountBits(n, steps);
      case 'lowestSetBit':
        return this.demoLowestSetBit(n, steps);
      case 'isolateLowest':
        return this.demoIsolateLowest(n, steps);
      case 'all':
      default:
        return this.demoAll(n, steps);
    }
  }
  
  parseInput(input) {
    if (typeof input === 'number') return { n: input, operation: 'all' };
    if (Array.isArray(input)) return { n: input[0], operation: input[1] || 'all', bitPos: input[2] };
    if (typeof input === 'object') return { 
      n: input.n || 13, 
      operation: input.operation || 'all', 
      bitPos: input.bitPos || 1 
    };
    return { n: 13, operation: 'all', bitPos: 1 };
  }
  
  numberToBits(n) {
    if (n === 0) return [0];
    const bits = [];
    while (n > 0) {
      bits.unshift(n & 1);
      n >>= 1;
    }
    return bits;
  }
  
  demoIsOdd(n, steps) {
    const result = n & 1;
    steps.push(this.snapshot({
      message: `n & 1 = ${n} & 1 = ${result}`,
      messageType: result ? 'success' : 'info',
      description: result ? `${n} is ODD (LSB is 1)` : `${n} is EVEN (LSB is 0)`,
      highlights: ['complete']
    }));
    return steps;
  }
  
  demoGetBit(n, pos, steps) {
    const bit = (n >> pos) & 1;
    this.setVariable('position', pos);
    this.setPointer('bitPos', pos, `bit ${pos}`);
    
    steps.push(this.snapshot({
      message: `(n >> ${pos}) & 1 = (${n} >> ${pos}) & 1 = ${bit}`,
      messageType: 'info',
      description: `Right shift by ${pos}, then check LSB. Bit ${pos} = ${bit}`,
      highlights: ['complete']
    }));
    return steps;
  }
  
  demoSetBit(n, pos, steps) {
    const result = n | (1 << pos);
    this.setVariable('position', pos);
    this.setVariable('result', result);
    this.setPointer('bitPos', pos, `bit ${pos}`);
    
    steps.push(this.snapshot({
      message: `n | (1 << ${pos}) = ${n} | ${1 << pos} = ${result}`,
      messageType: 'success',
      description: `Set bit ${pos} to 1. Binary: ${this.numberToBits(result).join('')}`,
      highlights: ['complete']
    }));
    return steps;
  }
  
  demoClearBit(n, pos, steps) {
    const result = n & ~(1 << pos);
    this.setVariable('position', pos);
    this.setVariable('result', result);
    this.setPointer('bitPos', pos, `bit ${pos}`);
    
    steps.push(this.snapshot({
      message: `n & ~(1 << ${pos}) = ${n} & ${~(1 << pos)} = ${result}`,
      messageType: 'info',
      description: `Clear bit ${pos} to 0. Binary: ${this.numberToBits(result).join('')}`,
      highlights: ['complete']
    }));
    return steps;
  }
  
  demoToggleBit(n, pos, steps) {
    const result = n ^ (1 << pos);
    this.setVariable('position', pos);
    this.setVariable('result', result);
    this.setPointer('bitPos', pos, `bit ${pos}`);
    
    steps.push(this.snapshot({
      message: `n ^ (1 << ${pos}) = ${n} ^ ${1 << pos} = ${result}`,
      messageType: 'info',
      description: `Toggle bit ${pos}. Binary: ${this.numberToBits(result).join('')}`,
      highlights: ['complete']
    }));
    return steps;
  }
  
  demoCountBits(n, steps) {
    let count = 0;
    let temp = n;
    this.setVariable('temp', temp);
    
    steps.push(this.snapshot({
      message: `Count set bits using n & (n - 1) trick`,
      messageType: 'info',
      description: 'Each iteration clears the lowest set bit'
    }));
    
    while (temp !== 0) {
      const before = temp;
      temp = temp & (temp - 1);
      count++;
      this.setVariable('temp', temp);
      this.setVariable('count', count);
      
      steps.push(this.snapshot({
        message: `${before} & ${before - 1} = ${temp} (cleared lowest set bit). Count = ${count}`,
        messageType: 'info',
        description: `Loop runs once per set bit, not 32 times`
      }));
    }
    
    steps.push(this.snapshot({
      message: `Total set bits in ${n} = ${count}`,
      messageType: 'success',
      highlights: ['complete']
    }));
    return steps;
  }
  
  demoLowestSetBit(n, steps) {
    const result = n & (n - 1);
    this.setVariable('result', result);
    
    steps.push(this.snapshot({
      message: `n & (n - 1) = ${n} & ${n - 1} = ${result}`,
      messageType: 'info',
      description: `Clears the lowest set bit. Original: ${this.numberToBits(n).join('')}, Result: ${this.numberToBits(result).join('')}`,
      highlights: ['complete']
    }));
    return steps;
  }
  
  demoIsolateLowest(n, steps) {
    const result = n & -n;
    this.setVariable('result', result);
    
    steps.push(this.snapshot({
      message: `n & -n = ${n} & ${-n} = ${result}`,
      messageType: 'info',
      description: `Isolates the lowest set bit (power of 2). Binary: ${this.numberToBits(result).join('')}`,
      highlights: ['complete']
    }));
    return steps;
  }
  
  demoAll(n, steps) {
    // Run all demos in sequence
    this.demoIsOdd(n, steps);
    this.demoGetBit(n, 1, steps);
    this.demoSetBit(n, 2, steps);
    this.demoClearBit(n, 1, steps);
    this.demoToggleBit(n, 0, steps);
    this.demoCountBits(n, steps);
    this.demoLowestSetBit(n, steps);
    this.demoIsolateLowest(n, steps);
    
    steps.push(this.snapshot({
      message: `All bit operations demonstrated on ${n}`,
      messageType: 'success',
      description: 'Key tricks: n&1 (odd), n&(n-1) (clear lowest), n&-n (isolate lowest), XOR swap',
      highlights: ['complete']
    }));
    return steps;
  }
}

const bitOperationsGenerator = new BitOperationsGenerator();

export function generateBitOperationsSteps(input) {
  return bitOperationsGenerator.generate(input);
}

export { BitOperationsGenerator };
/**
 * Longest Consecutive Sequence Step Generator
 * O(n) with Hash Set
 */

class LongestConsecutiveGenerator {
  createStep(overrides = {}) {
    return { line: null, variables: {}, data: null, pointers: {}, message: '', messageType: 'info', output: '', highlights: [], description: '', metadata: {}, ...overrides };
  }
  
  generate(input) {
    const steps = [];
    const { array } = this.parseInput(input);
    const arr = array || [100, 4, 200, 1, 3, 2];
    const set = new Set(arr);
    
    steps.push(this.createStep({
      message: `Longest Consecutive Sequence in [${arr.join(', ')}]`,
      messageType: 'info',
      description: 'Use HashSet for O(1) lookups. Only start counting from sequence beginnings (no num-1 in set).'
    }));
    
    let maxLen = 0, bestStart = 0;
    
    for (const num of arr) {
      if (!set.has(num - 1)) {
        steps.push(this.createStep({ message: `${num} is sequence start (no ${num-1} in set)`, messageType: 'info' }));
        let current = num, len = 1;
        while (set.has(current + 1)) {
          current++;
          len++;
        }
        steps.push(this.createStep({ message: `Sequence: ${num}..${current} (length ${len})`, messageType: 'success' }));
        if (len > maxLen) {
          maxLen = len;
          bestStart = num;
        }
      } else {
        steps.push(this.createStep({ message: `${num} not start (${num-1} exists), skip`, messageType: 'info' }));
      }
    }
    
    steps.push(this.createStep({ 
      message: `Longest: ${bestStart}..${bestStart+maxLen-1} (length ${maxLen})`, 
      messageType: 'success', 
      highlights: ['complete'] 
    }));
    return steps;
  }
  
  parseInput(input) {
    if (Array.isArray(input)) return { array: input };
    if (typeof input === 'object') return { array: input.array || [100, 4, 200, 1, 3, 2] };
    return { array: [100, 4, 200, 1, 3, 2] };
  }
  
  createStep(overrides = {}) {
    return { line: null, variables: {}, data: null, pointers: {}, message: '', messageType: 'info', output: '', highlights: [], description: '', metadata: {}, ...overrides };
  }
}

const longestConsecutiveGenerator = new LongestConsecutiveGenerator();

export function generateLongestConsecutiveSteps(input) {
  return longestConsecutiveGenerator.generate(input);
}

export { LongestConsecutiveGenerator };
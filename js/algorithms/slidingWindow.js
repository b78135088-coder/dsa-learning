/**
 * Sliding Window Technique - Step Generator
 * Covers: Fixed window (max sum subarray of size k), Variable window (longest substring without repeats)
 */

import { ArrayStepGenerator } from '../player.js';

class SlidingWindowGenerator extends ArrayStepGenerator {
  generate(input) {
    this.init(input);
    const steps = [];
    const { array, k, mode } = this.parseInput(input);
    this.array = array;
    
    if (mode === 'maxSumFixed' || !mode) {
      return this.generateMaxSumFixedK(array, k, steps);
    } else if (mode === 'longestUnique') {
      return this.generateLongestUnique(array, steps);
    } else if (mode === 'minSubarrayLen') {
      return this.generateMinSubarrayLen(array, k, steps);
    }
    
    return steps;
  }
  
  parseInput(input) {
    if (Array.isArray(input)) {
      return { array: input, k: 3, mode: 'maxSumFixed' };
    }
    return { 
      array: input.array || [2, 1, 5, 1, 3, 2], 
      k: input.k || 3,
      mode: input.mode || 'maxSumFixed'
    };
  }
  
  generateMaxSumFixedK(array, k, steps) {
    const n = array.length;
    
    steps.push(this.snapshot({
      message: `Sliding Window (fixed size ${k}): Maximum sum subarray of size ${k}`,
      messageType: 'info',
      description: 'Maintain window of size k, slide by removing left, adding right'
    }));
    
    if (n < k) {
      steps.push(this.snapshot({
        message: `Array length (${n}) < window size (${k}), not possible`,
        messageType: 'warning'
      }));
      return steps;
    }
    
    // Initial window
    let windowSum = 0;
    for (let i = 0; i < k; i++) {
      windowSum += array[i];
    }
    
    let maxSum = windowSum;
    let maxStart = 0;
    
    this.setVariable('windowSum', windowSum);
    this.setVariable('maxSum', maxSum);
    this.setPointer('windowStart', 0, 'start');
    this.setPointer('windowEnd', k - 1, 'end');
    this.setPointer('bestStart', 0, 'bestStart');
    this.setPointer('bestEnd', k - 1, 'bestEnd');
    
    steps.push(this.snapshot({
      message: `Initial window [0..${k-1}]: sum = ${windowSum}`,
      messageType: 'info',
      description: `Elements: [${array.slice(0, k).join(', ')}]`
    }));
    
    // Slide window
    for (let i = k; i < n; i++) {
      const outgoing = array[i - k];
      const incoming = array[i];
      
      steps.push(this.snapshot({
        message: `Slide: remove ${outgoing} (left), add ${incoming} (right)`,
        messageType: 'info',
        description: `Window moves from [${i-k}..${i-1}] to [${i-k+1}..${i}]`
      }));
      
      windowSum = windowSum - outgoing + incoming;
      this.setVariable('windowSum', windowSum);
      this.setPointer('windowStart', i - k + 1, 'start');
      this.setPointer('windowEnd', i, 'end');
      
      steps.push(this.snapshot({
        message: `New window sum = ${windowSum}`,
        messageType: 'comparison',
        description: `Compare ${windowSum} with max ${maxSum}`
      }));
      
      if (windowSum > maxSum) {
        maxSum = windowSum;
        maxStart = i - k + 1;
        this.setVariable('maxSum', maxSum);
        this.setVariable('maxStart', maxStart);
        this.setPointer('bestStart', maxStart, 'bestStart');
        this.setPointer('bestEnd', i, 'bestEnd');
        
        steps.push(this.snapshot({
          message: `New maximum! maxSum = ${maxSum} at window [${maxStart}..${i}]`,
          messageType: 'success',
          description: `Best window so far: [${array.slice(maxStart, maxStart + k).join(', ')}]`
        }));
      }
    }
    
    steps.push(this.snapshot({
      message: `Maximum sum of subarray size ${k} = ${maxSum}`,
      messageType: 'success',
      description: `Subarray: [${array.slice(maxStart, maxStart + k).join(', ')}]`,
      highlights: ['complete']
    }));
    
    steps[steps.length - 1].metadata = {
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      windowSize: k
    };
    
    return steps;
  }
  
  generateLongestUnique(array, steps) {
    // Convert to string-like array for demonstration
    const str = array.join('');
    const n = str.length;
    
    steps.push(this.snapshot({
      message: `Sliding Window (variable): Longest substring without repeating characters`,
      messageType: 'info',
      description: 'Expand right, contract left when duplicate found'
    }));
    
    const seen = new Map();
    let left = 0, maxLen = 0, maxStart = 0;
    
    this.setVariable('left', left);
    this.setVariable('maxLen', maxLen);
    this.setPointer('left', left, 'left');
    this.setPointer('right', 0, 'right');
    this.setPointer('bestStart', 0, 'bestStart');
    this.setPointer('bestEnd', 0, 'bestEnd');
    
    for (let right = 0; right < n; right++) {
      const char = str[right];
      this.setPointer('right', right, 'right');
      this.setVariable('right', right);
      
      steps.push(this.snapshot({
        message: `Expand right to ${right}: char = '${char}'`,
        messageType: 'info',
        description: `Current window: "${str.slice(left, right+1)}"`
      }));
      
      if (seen.has(char) && seen.get(char) >= left) {
        const prevIndex = seen.get(char);
        steps.push(this.snapshot({
          message: `Duplicate '${char}' found at index ${prevIndex} (in current window)`,
          messageType: 'warning',
          description: `Contract left from ${left} to ${prevIndex + 1}`
        }));
        
        left = prevIndex + 1;
        this.setVariable('left', left);
        this.setPointer('left', left, 'left');
      }
      
      seen.set(char, right);
      const currentLen = right - left + 1;
      
      if (currentLen > maxLen) {
        maxLen = currentLen;
        maxStart = left;
        this.setVariable('maxLen', maxLen);
        this.setPointer('bestStart', maxStart, 'bestStart');
        this.setPointer('bestEnd', right, 'bestEnd');
        
        steps.push(this.snapshot({
          message: `New longest! Length = ${maxLen}, substring = "${str.slice(maxStart, maxStart + maxLen)}"`,
          messageType: 'success',
          description: `Window [${left}..${right}] has all unique characters`
        }));
      }
    }
    
    steps.push(this.snapshot({
      message: `Longest substring without repeats: length ${maxLen} = "${str.slice(maxStart, maxStart + maxLen)}"`,
      messageType: 'success',
      highlights: ['complete']
    }));
    
    steps[steps.length - 1].metadata = {
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(min(m,n)) where m is charset size',
      result: str.slice(maxStart, maxStart + maxLen)
    };
    
    return steps;
  }
  
  generateMinSubarrayLen(array, target, steps) {
    const n = array.length;
    
    steps.push(this.snapshot({
      message: `Sliding Window: Minimum size subarray sum >= ${target}`,
      messageType: 'info',
      description: 'Expand right until sum >= target, then contract left to minimize'
    }));
    
    let left = 0, sum = 0, minLen = Infinity, minStart = 0;
    
    this.setVariable('sum', 0);
    this.setVariable('minLen', '∞');
    this.setPointer('left', 0, 'left');
    this.setPointer('right', 0, 'right');
    
    for (let right = 0; right < n; right++) {
      sum += array[right];
      this.setVariable('sum', sum);
      this.setPointer('right', right, 'right');
      
      steps.push(this.snapshot({
        message: `Expand right to ${right}: sum = ${sum}`,
        messageType: 'info'
      }));
      
      while (sum >= target) {
        const currentLen = right - left + 1;
        
        steps.push(this.snapshot({
          message: `Sum ${sum} >= ${target}, window [${left}..${right}] length = ${currentLen}`,
          messageType: 'comparison',
          description: 'Try to shrink from left'
        }));
        
        if (currentLen < minLen) {
          minLen = currentLen;
          minStart = left;
          this.setVariable('minLen', minLen);
          this.setPointer('bestStart', minStart, 'bestStart');
          this.setPointer('bestEnd', right, 'bestEnd');
          
          steps.push(this.snapshot({
            message: `New minimum length: ${minLen}`,
            messageType: 'success'
          }));
        }
        
        sum -= array[left];
        this.setVariable('sum', sum);
        left++;
        this.setPointer('left', left, 'left');
        
        steps.push(this.snapshot({
          message: `Contract left: remove ${array[left-1]}, new sum = ${sum}`,
          messageType: 'info'
        }));
      }
    }
    
    const result = minLen === Infinity ? 0 : minLen;
    steps.push(this.snapshot({
      message: `Minimum subarray length with sum >= ${target}: ${result}`,
      messageType: result > 0 ? 'success' : 'warning',
      description: result > 0 ? `Subarray: [${array.slice(minStart, minStart + minLen).join(', ')}]` : 'No such subarray exists',
      highlights: ['complete']
    }));
    
    return steps;
  }
}

const slidingWindowGenerator = new SlidingWindowGenerator();

export function generateSlidingWindowSteps(input) {
  return slidingWindowGenerator.generate(input);
}

export { SlidingWindowGenerator };
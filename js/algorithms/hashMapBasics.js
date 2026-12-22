/**
 * Hash Map Basics Step Generator
 * Insert, Lookup, Collision handling, Two Sum, Group Anagrams
 */

class HashMapGenerator {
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
    const { mode, array, target, strings } = this.parseInput(input);
    
    if (mode === 'twoSum') {
      return this.demoTwoSum(array, target, steps);
    } else if (mode === 'groupAnagrams') {
      return this.demoGroupAnagrams(strings, steps);
    } else if (mode === 'frequency') {
      return this.demoFrequencyCount(array, steps);
    } else {
      return this.demoBasicHashMap(steps);
    }
  }
  
  parseInput(input) {
    if (Array.isArray(input)) return { mode: 'twoSum', array: input, target: 9 };
    if (typeof input === 'object') return { 
      mode: input.mode || 'basic',
      array: input.array || [2, 7, 11, 15],
      target: input.target || 9,
      strings: input.strings || ['eat', 'tea', 'tan', 'ate', 'nat', 'bat']
    };
    return { mode: 'basic' };
  }
  
  demoBasicHashMap(steps) {
    const map = new Map();
    
    steps.push(this.createStep({
      message: `Hash Map Basics`,
      messageType: 'info',
      description: 'Key-value storage with O(1) average insert/lookup. Handles collisions internally.'
    }));
    
    const ops = [
      ['set', 'name', 'Alice'],
      ['set', 'age', 25],
      ['set', 'city', 'NYC'],
      ['get', 'name'],
      ['get', 'age'],
      ['has', 'city'],
      ['delete', 'age'],
      ['get', 'age']
    ];
    
    ops.forEach(op => {
      const cmd = op[0];
      const key = op[1];
      const val = op[2];
      
      if (cmd === 'set') {
        map.set(key, val);
        steps.push(this.createStep({
          message: `map.set('${key}', ${typeof val === 'string' ? "'" + val + "'" : val})`,
          messageType: 'info',
          description: `Map size: ${map.size}. Keys: [${[...map.keys()].join(', ')}]`
        }));
      } else if (cmd === 'get') {
        const result = map.get(key);
        steps.push(this.createStep({
          message: `map.get('${key}') → ${result !== undefined ? (typeof result === 'string' ? "'" + result + "'" : result) : 'undefined'}`,
          messageType: result !== undefined ? 'success' : 'warning',
          description: result !== undefined ? 'Key found' : 'Key not found'
        }));
      } else if (cmd === 'has') {
        steps.push(this.createStep({
          message: `map.has('${key}') → ${map.has(key)}`,
          messageType: map.has(key) ? 'success' : 'warning'
        }));
      } else if (cmd === 'delete') {
        const deleted = map.delete(key);
        steps.push(this.createStep({
          message: `map.delete('${key}') → ${deleted}`,
          messageType: 'info',
          description: `Map size now: ${map.size}`
        }));
      }
    });
    
    return steps;
  }
  
  demoTwoSum(array, target, steps) {
    const map = new Map();
    
    steps.push(this.createStep({
      message: `Two Sum: Find indices of two numbers that add to ${target}`,
      messageType: 'info',
      description: 'For each number, check if complement (target - num) exists in map. O(n) time.'
    }));
    
    for (let i = 0; i < array.length; i++) {
      const num = array[i];
      const complement = target - num;
      
      this.setVariable('i', i);
      this.setVariable('num', num);
      this.setVariable('complement', complement);
      
      steps.push(this.createStep({
        message: `Index ${i}: num = ${num}, complement = ${target} - ${num} = ${complement}`,
        messageType: 'info',
        description: `Check if ${complement} is in map`
      }));
      
      if (map.has(complement)) {
        const j = map.get(complement);
        steps.push(this.createStep({
          message: `Found! complement ${complement} at index ${j}. Pair: [${j}, ${i}]`,
          messageType: 'success',
          highlights: ['found']
        }));
        return steps;
      }
      
      map.set(num, i);
      steps.push(this.createStep({
        message: `Store ${num} → index ${i} in map. Map: ${[...map.entries()].map(([k,v]) => `${k}:${v}`).join(', ')}`,
        messageType: 'info'
      }));
    }
    
    steps.push(this.createStep({
      message: `No pair found`,
      messageType: 'warning'
    }));
    
    return steps;
  }
  
  demoGroupAnagrams(strings, steps) {
    const groups = new Map();
    
    steps.push(this.createStep({
      message: `Group Anagrams: [${strings.join(', ')}]`,
      messageType: 'info',
      description: 'Sort each string to get canonical key. Anagrams have same sorted key.'
    }));
    
    strings.forEach((str, i) => {
      const key = str.split('').sort().join('');
      
      this.setVariable('str', str);
      this.setVariable('key', key);
      
      steps.push(this.createStep({
        message: `"${str}" → sorted key = "${key}"`,
        messageType: 'info',
        description: `Group by key "${key}"`
      }));
      
      if (!groups.has(key)) {
        groups.set(key, []);
      }
      groups.get(key).push(str);
      
      steps.push(this.createStep({
        message: `Group "${key}": [${groups.get(key).join(', ')}]`,
        messageType: 'info'
      }));
    });
    
    const result = [...groups.values()];
    steps.push(this.createStep({
      message: `Result: ${result.map(g => `[${g.join(', ')}]`).join(', ')}`,
      messageType: 'success',
      highlights: ['complete']
    }));
    
    return steps;
  }
  
  demoFrequencyCount(array, steps) {
    const freq = new Map();
    
    steps.push(this.createStep({
      message: `Frequency Count: [${array.join(', ')}]`,
      messageType: 'info',
      description: 'Count occurrences of each element using hash map'
    }));
    
    array.forEach((val, i) => {
      const count = (freq.get(val) || 0) + 1;
      freq.set(val, count);
      
      steps.push(this.createStep({
        message: `Index ${i}: ${val} → count = ${count}`,
        messageType: 'info',
        description: `Map: ${[...freq.entries()].map(([k,v]) => `${k}:${v}`).join(', ')}`
      }));
    });
    
    steps.push(this.createStep({
      message: `Final frequencies: ${[...freq.entries()].map(([k,v]) => `${k}:${v}`).join(', ')}`,
      messageType: 'success',
      highlights: ['complete']
    }));
    
    return steps;
  }
  
  setVariable(name, value) {
    // For tracking in steps
  }
}

const hashMapGenerator = new HashMapGenerator();

export function generateHashMapSteps(input) {
  return hashMapGenerator.generate(input);
}

export { HashMapGenerator };

/**
 * BST Search & Insert Step Generator
 */

class BSTSearchInsertGenerator {
  createStep(overrides = {}) {
    return { line: null, variables: {}, data: null, pointers: {}, message: '', messageType: 'info', output: '', highlights: [], description: '', metadata: {}, ...overrides };
  }
  
  generate(input) {
    const steps = [];
    const { array, target, mode } = this.parseInput(input);
    const arr = array || [4, 2, 7, 1, 3];
    const root = this.buildTree(arr);
    const val = target || 5;
    
    if (mode === 'insert') {
      return this.demoInsert(root, val, steps);
    }
    return this.demoSearch(root, val, steps);
  }
  
  parseInput(input) {
    if (typeof input === 'object') return { array: input.array, target: input.target, mode: input.mode };
    return { array: [4, 2, 7, 1, 3], target: 5, mode: 'insert' };
  }
  
  buildTree(arr) {
    if (!arr.length) return null;
    const nodes = arr.map((v, i) => ({ val: v, left: null, right: null, id: i }));
    for (let i = 0; i < nodes.length; i++) {
      const l = 2*i+1, r = 2*i+2;
      if (l < nodes.length) nodes[i].left = nodes[l];
      if (r < nodes.length) nodes[i].right = nodes[r];
    }
    return nodes[0];
  }
  
  demoSearch(root, target, steps) {
    steps.push(this.createStep({ message: `BST Search for ${target}`, messageType: 'info', description: 'Compare with root, go left if smaller, right if larger.' }));
    let current = root;
    while (current) {
      if (current.val === target) {
        steps.push(this.createStep({ message: `Found ${target}!`, messageType: 'success', highlights: ['complete'] }));
        return steps;
      } else if (target < current.val) {
        steps.push(this.createStep({ message: `${target} < ${current.val} → go left`, messageType: 'info' }));
        current = current.left;
      } else {
        steps.push(this.createStep({ message: `${target} > ${current.val} → go right`, messageType: 'info' }));
        current = current.right;
      }
    }
    steps.push(this.createStep({ message: `${target} not found`, messageType: 'warning' }));
    return steps;
  }
  
  demoInsert(root, val, steps) {
    steps.push(this.createStep({ message: `BST Insert ${val}`, messageType: 'info', description: 'Find insertion point (where null would be), attach new node.' }));
    let current = root, parent = null;
    while (current) {
      parent = current;
      if (val < current.val) {
        steps.push(this.createStep({ message: `${val} < ${current.val} → go left`, messageType: 'info' }));
        current = current.left;
      } else {
        steps.push(this.createStep({ message: `${val} > ${current.val} → go right`, messageType: 'info' }));
        current = current.right;
      }
    }
    steps.push(this.createStep({ message: `Insert ${val} as ${val < parent.val ? 'left' : 'right'} child of ${parent.val}`, messageType: 'success', highlights: ['complete'] }));
    return steps;
  }
}

export function generateBSTSearchInsertSteps(input) {
  return new BSTSearchInsertGenerator().generate(input);
}
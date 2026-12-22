/**
 * Balanced Tree Check Step Generator
 */

class TreeBalanceGenerator {
  createStep(overrides = {}) {
    return { line: null, variables: {}, data: null, pointers: {}, message: '', messageType: 'info', output: '', highlights: [], description: '', metadata: {}, ...overrides };
  }
  
  parseInput(input) {
    if (Array.isArray(input)) return { array: input };
    if (typeof input === 'object' && input !== null) return { array: input.array || [1, 2, 3, 4, 5, null, 6, null, null, 7] };
    return { array: [1, 2, 3, 4, 5, null, 6, null, null, 7] };
  }
  
  generate(input) {
    const steps = [];
    const { array } = this.parseInput(input);
    const arr = array || [1, 2, 3, 4, 5, null, 6, null, null, 7];
    const root = this.buildTree(arr);
    
    steps.push(this.createStep({
      message: `Check if Tree is Height-Balanced`,
      messageType: 'info',
      description: 'For every node, |height(left) - height(right)| ≤ 1. Post-order check.',
      data: { tree: this.treeToArray(root), type: 'tree' }
    }));
    
    let balanced = true;
    const check = (node) => {
      if (!node) return 0;
      const lh = check(node.left);
      const rh = check(node.right);
      if (Math.abs(lh - rh) > 1) balanced = false;
      return 1 + Math.max(lh, rh);
    };
    check(root);
    
    steps.push(this.createStep({
      message: balanced ? 'Tree is BALANCED' : 'Tree is NOT balanced',
      messageType: balanced ? 'success' : 'danger',
      highlights: ['complete']
    }));
    return steps;
  }
  
  buildTree(arr) {
    if (!arr.length || arr[0] === null) return null;
    const nodes = arr.map((v, i) => v !== null ? { val: v, left: null, right: null, id: i } : null);
    for (let i = 0; i < nodes.length; i++) {
      if (nodes[i]) {
        const l = 2*i+1, r = 2*i+2;
        if (l < nodes.length) nodes[i].left = nodes[l];
        if (r < nodes.length) nodes[i].right = nodes[r];
      }
    }
    return nodes[0];
  }
  
  treeToArray(root) {
    if (!root) return [];
    const q = [root], res = [];
    while (q.length) {
      const n = q.shift();
      if (n) { res.push(n.val); q.push(n.left); q.push(n.right); }
      else res.push(null);
    }
    while (res.length && res[res.length-1] === null) res.pop();
    return res;
  }
}

export function generateTreeBalanceSteps(input) {
  return new TreeBalanceGenerator().generate(input);
}
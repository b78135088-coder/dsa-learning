/**
 * Tree Height & Diameter Step Generator
 */

class TreeHeightDiameterGenerator {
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
      message: `Tree Height & Diameter`,
      messageType: 'info',
      description: 'Height = longest path from root to leaf. Diameter = longest path between any two nodes.',
      data: { tree: this.treeToArray(root), type: 'tree' }
    }));
    
    // Height
    const height = (node) => {
      if (!node) return -1; // edges, so null = -1
      const lh = height(node.left);
      const rh = height(node.right);
      return 1 + Math.max(lh, rh);
    };
    
    const h = height(root);
    steps.push(this.createStep({
      message: `Height (edges) = ${h}`,
      messageType: 'success'
    }));
    
    // Diameter
    let diameter = 0;
    const diameterHelper = (node) => {
      if (!node) return -1;
      const lh = diameterHelper(node.left);
      const rh = diameterHelper(node.right);
      diameter = Math.max(diameter, 2 + lh + rh);
      return 1 + Math.max(lh, rh);
    };
    diameterHelper(root);
    
    steps.push(this.createStep({
      message: `Diameter (edges) = ${diameter}`,
      messageType: 'success',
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

export function generateTreeHeightDiameterSteps(input) {
  return new TreeHeightDiameterGenerator().generate(input);
}
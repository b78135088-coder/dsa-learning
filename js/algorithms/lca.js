/**
 * Lowest Common Ancestor Step Generator
 * Binary Tree and BST
 */

class LCAGenerator {
  createStep(overrides = {}) {
    return { line: null, variables: {}, data: null, pointers: {}, message: '', messageType: 'info', output: '', highlights: [], description: '', metadata: {}, ...overrides };
  }
  
  generate(input) {
    const steps = [];
    const { array, mode, p, q } = this.parseInput(input);
    const arr = array || [3, 5, 1, 6, 2, 0, 8, null, null, 7, 4];
    const root = this.buildTree(arr);
    const pVal = p || 5, qVal = q || 1;
    
    if (mode === 'bst') {
      return this.demoBST(root, pVal, qVal, steps);
    }
    return this.demoBT(root, pVal, qVal, steps);
  }
  
  parseInput(input) {
    if (typeof input === 'object') return { array: input.array, mode: input.mode, p: input.p, q: input.q };
    return { array: [3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], mode: 'bt', p: 5, q: 1 };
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
  
  demoBT(root, p, q, steps) {
    steps.push(this.createStep({
      message: `LCA in Binary Tree: find lowest common ancestor of ${p} and ${q}`,
      messageType: 'info',
      description: 'Post-order traversal. If node is p or q, return it. If left and right both return non-null, this is LCA.'
    }));
    
    const findLCA = (node) => {
      if (!node) return null;
      if (node.val === p || node.val === q) return node;
      
      const left = findLCA(node.left);
      const right = findLCA(node.right);
      
      if (left && right) {
        steps.push(this.createStep({ message: `LCA found: ${node.val} (${p} in left, ${q} in right)`, messageType: 'success', highlights: ['complete'] }));
        return node;
      }
      return left || right;
    };
    
    findLCA(root);
    return steps;
  }
  
  demoBST(root, p, q, steps) {
    steps.push(this.createStep({
      message: `LCA in BST: use BST property (left < root < right)`,
      messageType: 'info',
      description: 'If both < root, go left. If both > root, go right. Else root is LCA.'
    }));
    
    let current = root;
    while (current) {
      if (p < current.val && q < current.val) {
        steps.push(this.createStep({ message: `Both ${p},${q} < ${current.val} → go left`, messageType: 'info' }));
        current = current.left;
      } else if (p > current.val && q > current.val) {
        steps.push(this.createStep({ message: `Both ${p},${q} > ${current.val} → go right`, messageType: 'info' }));
        current = current.right;
      } else {
        steps.push(this.createStep({ message: `LCA = ${current.val} (split point)`, messageType: 'success', highlights: ['complete'] }));
        break;
      }
    }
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
}

export function generateLCASteps(input) {
  return new LCAGenerator().generate(input);
}
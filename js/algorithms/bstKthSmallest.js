/**
 * Kth Smallest in BST Step Generator
 */

class BSTKthSmallestGenerator {
  createStep(overrides = {}) {
    return { line: null, variables: {}, data: null, pointers: {}, message: '', messageType: 'info', output: '', highlights: [], description: '', metadata: {}, ...overrides };
  }
  
  parseInput(input) {
    if (Array.isArray(input)) return { array: input, k: 3 };
    if (typeof input === 'object' && input !== null) return { array: input.array || [5, 3, 6, 2, 4, null, null, 1], k: input.k || 3 };
    return { array: [5, 3, 6, 2, 4, null, null, 1], k: 3 };
  }
  
  generate(input) {
    const steps = [];
    const { array, k } = this.parseInput(input);
    const arr = array || [5, 3, 6, 2, 4, null, null, 1];
    const root = this.buildTree(arr);
    const targetK = k || 3;
    
    steps.push(this.createStep({ message: `Kth Smallest in BST (k=${targetK})`, messageType: 'info', description: 'Inorder traversal gives sorted order. Stop at kth element.' }));
    
    let count = 0, result = null;
    const inorder = (node) => {
      if (!node || result !== null) return;
      inorder(node.left);
      count++;
      steps.push(this.createStep({ message: `Visit ${node.val} (#${count})`, messageType: 'info' }));
      if (count === targetK) {
        result = node.val;
        steps.push(this.createStep({ message: `Found kth smallest: ${result}`, messageType: 'success', highlights: ['complete'] }));
        return;
      }
      inorder(node.right);
    };
    inorder(root);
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

export function generateBSTKthSmallestSteps(input) {
  return new BSTKthSmallestGenerator().generate(input);
}
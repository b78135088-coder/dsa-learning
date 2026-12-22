/**
 * Validate BST Step Generator
 */

class BSTValidateGenerator {
  createStep(overrides = {}) {
    return { line: null, variables: {}, data: null, pointers: {}, message: '', messageType: 'info', output: '', highlights: [], description: '', metadata: {}, ...overrides };
  }
  
  parseInput(input) {
    if (Array.isArray(input)) return { array: input };
    if (typeof input === 'object' && input !== null) return { array: input.array || [2, 1, 3] };
    return { array: [2, 1, 3] };
  }
  
  generate(input) {
    const steps = [];
    const { array } = this.parseInput(input);
    const arr = array || [2, 1, 3];
    const root = this.buildTree(arr);
    
    steps.push(this.createStep({ message: `Validate BST`, messageType: 'info', description: 'Inorder traversal should be strictly increasing. Or use range validation: each node must be in (min, max).' }));
    
    let prev = null, valid = true;
    const inorder = (node) => {
      if (!node || !valid) return;
      inorder(node.left);
      if (prev !== null && node.val <= prev) {
        valid = false;
        steps.push(this.createStep({ message: `Invalid: ${node.val} ≤ ${prev} (inorder: ${prev}, ${node.val})`, messageType: 'danger' }));
      }
      prev = node.val;
      inorder(node.right);
    };
    inorder(root);
    
    steps.push(this.createStep({ message: valid ? 'Valid BST' : 'Invalid BST', messageType: valid ? 'success' : 'danger', highlights: ['complete'] }));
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

export function generateBSTValidateSteps(input) {
  return new BSTValidateGenerator().generate(input);
}
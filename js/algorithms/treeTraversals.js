/**
 * Tree Traversals Step Generator
 * Preorder, Inorder, Postorder, Level Order (BFS)
 */

class TreeTraversalGenerator {
  constructor() {
    this.stepId = 0;
    this.root = null; // Store root for recursive functions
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
    const { array, mode } = this.parseInput(input);
    
    // Build tree from array (level order, null for empty)
    this.root = this.buildTree(array);
    
    if (mode === 'inorder') {
      return this.demoInorder(this.root, steps);
    } else if (mode === 'postorder') {
      return this.demoPostorder(this.root, steps);
    } else if (mode === 'levelorder') {
      return this.demoLevelOrder(this.root, steps);
    } else {
      return this.demoPreorder(this.root, steps);
    }
  }
  
  parseInput(input) {
    if (Array.isArray(input)) return { array: input, mode: 'preorder' };
    if (typeof input === 'object') return { 
      array: input.array || [1, 2, 3, 4, 5, null, 6, null, null, 7],
      mode: input.mode || 'preorder'
    };
    return { array: [1, 2, 3, 4, 5, null, 6, null, null, 7], mode: 'preorder' };
  }
  
  buildTree(arr) {
    if (!arr || arr.length === 0 || arr[0] === null) return null;
    
    const nodes = arr.map((val, i) => val !== null ? { val, left: null, right: null, id: i } : null);
    
    for (let i = 0; i < nodes.length; i++) {
      if (nodes[i]) {
        const leftIdx = 2 * i + 1;
        const rightIdx = 2 * i + 2;
        if (leftIdx < nodes.length) nodes[i].left = nodes[leftIdx];
        if (rightIdx < nodes.length) nodes[i].right = nodes[rightIdx];
      }
    }
    
    return nodes[0];
  }
  
  treeToArray(root) {
    if (!root) return [];
    const result = [];
    const queue = [root];
    while (queue.length > 0) {
      const node = queue.shift();
      if (node) {
        result.push(node.val);
        queue.push(node.left);
        queue.push(node.right);
      } else {
        result.push(null);
      }
    }
    // Trim trailing nulls
    while (result.length > 0 && result[result.length-1] === null) result.pop();
    return result;
  }
  
  demoPreorder(root, steps) {
    const result = [];
    const callStack = [];
    
    steps.push(this.createStep({
      message: `Preorder Traversal (Root → Left → Right)`,
      messageType: 'info',
      description: 'Visit root, then recursively traverse left subtree, then right subtree.',
      data: { tree: this.treeToArray(this.root), type: 'tree' }
    }));
    
    this.preorderRecursive(this.root, callStack, result, steps);
    
    steps.push(this.createStep({
      message: `Preorder: [${result.join(', ')}]`,
      messageType: 'success',
      highlights: ['complete'],
      data: { tree: this.treeToArray(this.root), type: 'tree' }
    }));
    
    return steps;
  }
  
  preorderRecursive(node, callStack, result, steps) {
    if (!node) return;
    
    callStack.push(node.val);
    
    // Visit root
    result.push(node.val);
    steps.push(this.createStep({
      message: `Visit ${node.val} (Root)`,
      messageType: 'info',
      description: `Preorder: Root first. Result so far: [${result.join(', ')}]`,
      data: { tree: this.treeToArray(this.root), type: 'tree', visit: node.val },
      pointers: { current: node.val }
    }));
    
    // Left
    if (node.left) {
      steps.push(this.createStep({
        message: `Go left to ${node.left.val}`,
        messageType: 'info',
        data: { tree: this.treeToArray(this.root), type: 'tree' },
        pointers: { current: node.left.val }
      }));
      this.preorderRecursive(node.left, callStack, result, steps);
    }
    
    // Right
    if (node.right) {
      steps.push(this.createStep({
        message: `Go right to ${node.right.val}`,
        messageType: 'info',
        data: { tree: this.treeToArray(this.root), type: 'tree' },
        pointers: { current: node.right.val }
      }));
      this.preorderRecursive(node.right, callStack, result, steps);
    }
    
    callStack.pop();
  }
  
  demoInorder(root, steps) {
    const result = [];
    
    steps.push(this.createStep({
      message: `Inorder Traversal (Left → Root → Right)`,
      messageType: 'info',
      description: 'For BST, gives sorted order. Recursively: left, root, right.',
      data: { tree: this.treeToArray(this.root), type: 'tree' }
    }));
    
    this.inorderRecursive(this.root, result, steps);
    
    steps.push(this.createStep({
      message: `Inorder: [${result.join(', ')}]`,
      messageType: 'success',
      highlights: ['complete'],
      data: { tree: this.treeToArray(this.root), type: 'tree' }
    }));
    
    return steps;
  }
  
  inorderRecursive(node, result, steps) {
    if (!node) return;
    
    // Left
    if (node.left) {
      this.inorderRecursive(node.left, result, steps);
    }
    
    // Root
    result.push(node.val);
    steps.push(this.createStep({
      message: `Visit ${node.val} (Root)`,
      messageType: 'info',
      description: `Inorder: Left, Root, Right. Result: [${result.join(', ')}]`,
      data: { tree: this.treeToArray(this.root), type: 'tree', visit: node.val },
      pointers: { current: node.val }
    }));
    
    // Right
    if (node.right) {
      this.inorderRecursive(node.right, result, steps);
    }
  }
  
  demoPostorder(root, steps) {
    const result = [];
    
    steps.push(this.createStep({
      message: `Postorder Traversal (Left → Right → Root)`,
      messageType: 'info',
      description: 'Children first, then root. Useful for deleting trees, postfix expressions.',
      data: { tree: this.treeToArray(this.root), type: 'tree' }
    }));
    
    this.postorderRecursive(this.root, result, steps);
    
    steps.push(this.createStep({
      message: `Postorder: [${result.join(', ')}]`,
      messageType: 'success',
      highlights: ['complete'],
      data: { tree: this.treeToArray(this.root), type: 'tree' }
    }));
    
    return steps;
  }
  
  postorderRecursive(node, result, steps) {
    if (!node) return;
    
    if (node.left) {
      this.postorderRecursive(node.left, result, steps);
    }
    
    if (node.right) {
      this.postorderRecursive(node.right, result, steps);
    }
    
    result.push(node.val);
    steps.push(this.createStep({
      message: `Visit ${node.val} (Root)`,
      messageType: 'info',
      description: `Postorder: Left, Right, Root. Result: [${result.join(', ')}]`,
      data: { tree: this.treeToArray(this.root), type: 'tree', visit: node.val },
      pointers: { current: node.val }
    }));
  }
  
  demoLevelOrder(root, steps) {
    if (!this.root) return steps;
    
    const queue = [this.root];
    const result = [];
    
    steps.push(this.createStep({
      message: `Level Order Traversal (BFS)`,
      messageType: 'info',
      description: 'Visit level by level using queue. Root, then level 1, level 2, ...',
      data: { tree: this.treeToArray(this.root), type: 'tree' }
    }));
    
    let level = 0;
    while (queue.length > 0) {
      const levelSize = queue.length;
      const levelNodes = [];
      
      steps.push(this.createStep({
        message: `Level ${level}: ${queue.length} nodes in queue`,
        messageType: 'info',
        data: { tree: this.treeToArray(this.root), type: 'tree' },
        pointers: { queue: queue.map(n => n.val).join(', ') }
      }));
      
      for (let i = 0; i < levelSize; i++) {
        const node = queue.shift();
        levelNodes.push(node.val);
        result.push(node.val);
        
        steps.push(this.createStep({
          message: `Visit ${node.val}`,
          messageType: 'info',
          description: `Level ${level}: [${levelNodes.join(', ')}]. Result: [${result.join(', ')}]`,
          data: { tree: this.treeToArray(this.root), type: 'tree', visit: node.val },
          pointers: { current: node.val }
        }));
        
        if (node.left) queue.push(node.left);
        if (node.right) queue.push(node.right);
      }
      
      level++;
    }
    
    steps.push(this.createStep({
      message: `Level Order: [${result.join(', ')}]`,
      messageType: 'success',
      highlights: ['complete'],
      data: { tree: this.treeToArray(this.root), type: 'tree' }
    }));
    
    return steps;
  }
  
  buildTree(arr) {
    if (!arr || arr.length === 0 || arr[0] === null) return null;
    
    const nodes = arr.map((val, i) => val !== null ? { val, left: null, right: null, id: i } : null);
    
    for (let i = 0; i < nodes.length; i++) {
      if (nodes[i]) {
        const leftIdx = 2 * i + 1;
        const rightIdx = 2 * i + 2;
        if (leftIdx < nodes.length) nodes[i].left = nodes[leftIdx];
        if (rightIdx < nodes.length) nodes[i].right = nodes[rightIdx];
      }
    }
    
    return nodes[0];
  }
  
  treeToArray(root) {
    if (!root) return [];
    const result = [];
    const queue = [root];
    while (queue.length > 0) {
      const node = queue.shift();
      if (node) {
        result.push(node.val);
        queue.push(node.left);
        queue.push(node.right);
      } else {
        result.push(null);
      }
    }
    // Trim trailing nulls
    while (result.length > 0 && result[result.length-1] === null) result.pop();
    return result;
  }
}

export function generateTreeTraversalSteps(input) {
  return new TreeTraversalGenerator().generate(input);
}
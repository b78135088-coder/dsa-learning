/**
 * Segment Tree Step Generator
 */

class SegmentTreeGenerator {
  createStep(overrides = {}) {
    return { line: null, variables: {}, data: null, pointers: {}, message: '', messageType: 'info', output: '', highlights: [], description: '', metadata: {}, ...overrides };
  }
  
  generate(input) {
    const steps = [];
    const { array } = this.parseInput(input);
    const arr = array || [1, 3, 5, 7, 9, 11];
    const n = arr.length;
    
    // Build tree array (size 4n)
    const tree = Array(4 * n).fill(0);
    
    const build = (node, l, r) => {
      if (l === r) {
        tree[node] = arr[l];
        steps.push(this.createStep({ message: `Leaf ${node}: arr[${l}] = ${arr[l]}`, messageType: 'info' }));
        return;
      }
      const mid = Math.floor((l + r) / 2);
      build(node * 2, l, mid);
      build(node * 2 + 1, mid + 1, r);
      tree[node] = tree[node * 2] + tree[node * 2 + 1];
      steps.push(this.createStep({ message: `Node ${node} [${l},${r}] = ${tree[node*2]} + ${tree[node*2+1]} = ${tree[node]}`, messageType: 'success' }));
    };
    
    const update = (node, l, r, idx, val) => {
      if (l === r) {
        tree[node] = val;
        steps.push(this.createStep({ message: `Update leaf ${node} to ${val}`, messageType: 'info' }));
        return;
      }
      const mid = Math.floor((l + r) / 2);
      if (idx <= mid) update(node * 2, l, mid, idx, val);
      else update(node * 2 + 1, mid + 1, r, idx, val);
      tree[node] = tree[node * 2] + tree[node * 2 + 1];
      steps.push(this.createStep({ message: `Update node ${node} = ${tree[node]}`, messageType: 'info' }));
    };
    
    const query = (node, l, r, ql, qr) => {
      if (ql > r || qr < l) return 0;
      if (ql <= l && r <= qr) {
        steps.push(this.createStep({ message: `Node ${node} [${l},${r}] fully in range → ${tree[node]}`, messageType: 'success' }));
        return tree[node];
      }
      const mid = Math.floor((l + r) / 2);
      return query(node * 2, l, mid, ql, qr) + query(node * 2 + 1, mid + 1, r, ql, qr);
    };
    
    steps.push(this.createStep({ message: `Segment Tree on [${arr.join(', ')}]`, messageType: 'info', description: 'Tree[node] = sum of range. Build O(n), update/query O(log n).' }));
    
    build(1, 0, n - 1);
    steps.push(this.createStep({ message: `Tree built. Root sum = ${tree[1]}`, messageType: 'info' }));
    
    // Query
    const sum = query(1, 0, n - 1, 1, 4);
    steps.push(this.createStep({ message: `Query sum[1..4] = ${sum}`, messageType: 'success' }));
    
    // Update
    update(1, 0, n - 1, 2, 10);
    steps.push(this.createStep({ message: `Update index 2 to 10`, messageType: 'info' }));
    steps.push(this.createStep({ message: `New query sum[1..4] = ${query(1, 0, n - 1, 1, 4)}`, messageType: 'success', highlights: ['complete'] }));
    return steps;
  }
  
  parseInput(input) { return { array: input?.array || [1, 3, 5, 7, 9, 11] }; }
}

export function generateSegmentTreeSteps(input) { return new SegmentTreeGenerator().generate(input); }
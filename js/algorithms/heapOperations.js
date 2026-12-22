/**
 * Heap Operations Step Generator
 * Min Heap, Max Heap, Heapify, Insert, Extract, Kth Largest
 */

class HeapGenerator {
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
    const { array, mode, k } = this.parseInput(input);
    
    if (mode === 'maxHeap') {
      return this.demoMaxHeap(array, steps);
    } else if (mode === 'kthLargest') {
      return this.demoKthLargest(array, k, steps);
    } else if (mode === 'heapSort') {
      return this.demoHeapSort(array, steps);
    } else {
      return this.demoMinHeap(array, steps);
    }
  }
  
  parseInput(input) {
    if (Array.isArray(input)) return { array: input, mode: 'minHeap' };
    if (typeof input === 'object') return { 
      array: input.array || [5, 2, 9, 1, 5, 6],
      mode: input.mode || 'minHeap',
      k: input.k || 3
    };
    return { array: [5, 2, 9, 1, 5, 6], mode: 'minHeap' };
  }
  
  demoMinHeap(array, steps) {
    const heap = [];
    
    steps.push(this.createStep({
      message: `Min Heap Construction: Insert [${array.join(', ')}] one by one`,
      messageType: 'info',
      description: 'Min heap: parent ≤ children. Insert at end, sift up.',
      data: { heap: [], type: 'heap' }
    }));
    
    array.forEach((val, i) => {
      this.setVariable('inserting', val);
      this.setVariable('index', i);
      
      // Insert at end
      heap.push(val);
      steps.push(this.createStep({
        message: `Insert ${val} at end. Heap: [${heap.join(', ')}]`,
        messageType: 'info',
        data: { heap: [...heap], type: 'heap' },
        pointers: { inserted: heap.length - 1 }
      }));
      
      // Sift up
      let idx = heap.length - 1;
      while (idx > 0) {
        const parentIdx = Math.floor((idx - 1) / 2);
        if (heap[idx] < heap[parentIdx]) {
          steps.push(this.createStep({
            message: `${heap[idx]} < ${heap[parentIdx]} (parent) → swap`,
            messageType: 'swap',
            description: `Sift up: child smaller than parent`,
            data: { heap: [...heap], type: 'heap' },
            pointers: { child: idx, parent: parentIdx }
          }));
          
          [heap[idx], heap[parentIdx]] = [heap[parentIdx], heap[idx]];
          idx = parentIdx;
        } else {
          break;
        }
      }
      
      steps.push(this.createStep({
        message: `After sift up: [${heap.join(', ')}] ✓ heap property satisfied`,
        messageType: 'success',
        data: { heap: [...heap], type: 'heap' }
      }));
    });
    
    steps.push(this.createStep({
      message: `Min Heap built: [${heap.join(', ')}]. Root (min) = ${heap[0]}`,
      messageType: 'success',
      highlights: ['complete'],
      data: { heap: [...heap], type: 'heap' }
    }));
    
    // Demonstrate extract min
    steps.push(this.createStep({
      message: `Extract Min (remove root)`,
      messageType: 'info',
      description: 'Swap root with last, remove last, sift down new root',
      data: { heap: [...heap], type: 'heap' }
    }));
    
    if (heap.length > 1) {
      const min = heap[0];
      heap[0] = heap.pop();
      
      steps.push(this.createStep({
        message: `Remove min (${min}). Move last to root. Heap: [${heap.join(', ')}]`,
        messageType: 'info',
        data: { heap: [...heap], type: 'heap' },
        pointers: { root: 0 }
      }));
      
      // Sift down
      let idx = 0;
      while (true) {
        const leftIdx = 2 * idx + 1;
        const rightIdx = 2 * idx + 2;
        let smallest = idx;
        
        if (leftIdx < heap.length && heap[leftIdx] < heap[smallest]) {
          smallest = leftIdx;
        }
        if (rightIdx < heap.length && heap[rightIdx] < heap[smallest]) {
          smallest = rightIdx;
        }
        
        if (smallest !== idx) {
          steps.push(this.createStep({
            message: `Sift down: ${heap[idx]} > ${heap[smallest]} (child) → swap`,
            messageType: 'swap',
            data: { heap: [...heap], type: 'heap' },
            pointers: { parent: idx, child: smallest }
          }));
          
          [heap[idx], heap[smallest]] = [heap[smallest], heap[idx]];
          idx = smallest;
        } else {
          break;
        }
      }
      
      steps.push(this.createStep({
        message: `After extract: [${heap.join(', ')}]. Next min = ${heap[0]}`,
        messageType: 'success',
        data: { heap: [...heap], type: 'heap' }
      }));
    }
    
    return steps;
  }
  
  demoMaxHeap(array, steps) {
    const heap = [];
    
    steps.push(this.createStep({
      message: `Max Heap Construction: Insert [${array.join(', ')}]`,
      messageType: 'info',
      description: 'Max heap: parent ≥ children. Same logic, reversed comparison.'
    }));
    
    array.forEach((val, i) => {
      heap.push(val);
      let idx = heap.length - 1;
      
      while (idx > 0) {
        const parentIdx = Math.floor((idx - 1) / 2);
        if (heap[idx] > heap[parentIdx]) {
          [heap[idx], heap[parentIdx]] = [heap[parentIdx], heap[idx]];
          idx = parentIdx;
        } else break;
      }
    });
    
    steps.push(this.createStep({
      message: `Max Heap built: [${heap.join(', ')}]. Root (max) = ${heap[0]}`,
      messageType: 'success',
      highlights: ['complete'],
      data: { heap: [...heap], type: 'heap' }
    }));
    
    return steps;
  }
  
  demoKthLargest(array, k, steps) {
    if (!k) k = 3;
    
    const minHeap = [];
    
    steps.push(this.createStep({
      message: `Find ${k}th Largest using Min Heap of size ${k}`,
      messageType: 'info',
      description: 'Keep k largest elements in min heap. Root is kth largest.'
    }));
    
    array.forEach((val, i) => {
      this.setVariable('val', val);
      
      if (minHeap.length < k) {
        minHeap.push(val);
        // Sift up
        let idx = minHeap.length - 1;
        while (idx > 0) {
          const p = Math.floor((idx - 1) / 2);
          if (minHeap[idx] < minHeap[p]) {
            [minHeap[idx], minHeap[p]] = [minHeap[p], minHeap[idx]];
            idx = p;
          } else break;
        }
        
        steps.push(this.createStep({
          message: `Insert ${val}. Heap (size ${minHeap.length}): [${minHeap.join(', ')}]`,
          messageType: minHeap.length === k ? 'success' : 'info',
          data: { heap: [...minHeap], type: 'heap' }
        }));
      } else if (val > minHeap[0]) {
        // Replace root and sift down
        minHeap[0] = val;
        let idx = 0;
        while (true) {
          const left = 2 * idx + 1;
          const right = 2 * idx + 2;
          let smallest = idx;
          if (left < k && minHeap[left] < minHeap[smallest]) smallest = left;
          if (right < k && minHeap[right] < minHeap[smallest]) smallest = right;
          if (smallest !== idx) {
            [minHeap[idx], minHeap[smallest]] = [minHeap[smallest], minHeap[idx]];
            idx = smallest;
          } else break;
        }
        
        steps.push(this.createStep({
          message: `${val} > min (${minHeap[0]}) → replace root. Heap: [${minHeap.join(', ')}]`,
          messageType: 'info',
          data: { heap: [...minHeap], type: 'heap' }
        }));
      } else {
        steps.push(this.createStep({
          message: `${val} ≤ min (${minHeap[0]}) → ignore`,
          messageType: 'info'
        }));
      }
    });
    
    steps.push(this.createStep({
      message: `${k}th Largest = ${minHeap[0]} (root of min heap)`,
      messageType: 'success',
      highlights: ['complete'],
      data: { heap: [...minHeap], type: 'heap' }
    }));
    
    return steps;
  }
  
  demoHeapSort(array, steps) {
    const arr = [...array];
    const n = arr.length;
    
    steps.push(this.createStep({
      message: `Heap Sort on [${arr.join(', ')}]`,
      messageType: 'info',
      description: 'Build max heap, repeatedly extract max to end of array'
    }));
    
    // Build max heap
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
      this.heapify(arr, n, i, steps);
    }
    
    steps.push(this.createStep({
      message: `Max heap built: [${arr.join(', ')}]`,
      messageType: 'success',
      data: { array: [...arr], type: 'heapSort' }
    }));
    
    // Extract elements
    for (let i = n - 1; i > 0; i--) {
      steps.push(this.createStep({
        message: `Swap root (max=${arr[0]}) with arr[${i}]=${arr[i]}`,
        messageType: 'swap',
        data: { array: [...arr], type: 'heapSort' },
        pointers: { root: 0, end: i }
      }));
      
      [arr[0], arr[i]] = [arr[i], arr[0]];
      
      this.heapify(arr, i, 0, steps);
      
      steps.push(this.createStep({
        message: `After heapify: [${arr.join(', ')}]. Sorted portion: [${arr.slice(i).join(', ')}]`,
        messageType: 'success',
        data: { array: [...arr], type: 'heapSort', sorted: arr.slice(i) }
      }));
    }
    
    steps.push(this.createStep({
      message: `Heap Sort complete: [${arr.join(', ')}]`,
      messageType: 'success',
      highlights: ['complete']
    }));
    
    return steps;
  }
  
  heapify(arr, n, i, steps) {
    let largest = i;
    const left = 2 * i + 1;
    const right = 2 * i + 2;
    
    if (left < n && arr[left] > arr[largest]) largest = left;
    if (right < n && arr[right] > arr[largest]) largest = right;
    
    if (largest !== i) {
      steps.push(this.createStep({
        message: `Heapify: ${arr[i]} < ${arr[largest]} (child) → swap`,
        messageType: 'swap',
        data: { array: [...arr], type: 'heapSort' },
        pointers: { parent: i, child: largest }
      }));
      
      [arr[i], arr[largest]] = [arr[largest], arr[i]];
      this.heapify(arr, n, largest, steps);
    }
  }
  
  setVariable(name, value) {
    // For tracking in steps
  }
}

const heapGenerator = new HeapGenerator();

export function generateHeapSteps(input) {
  return heapGenerator.generate(input);
}

export { HeapGenerator };

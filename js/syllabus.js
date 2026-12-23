/**
 * DSA Learning Website - Syllabus Data
 * Topic order follows the GeeksforGeeks DSA Tutorial course sequence
 * (https://www.geeksforgeeks.org/dsa/dsa-tutorial-learn-data-structures-and-algorithms/)
 */

const SYLLABUS = {
  units: [
    {
      id: 1,
      title: 'Fundamentals',
      slug: 'fundamentals',
      priority: 'HIGH',
      topics: [
        { slug: 'big-o-basics', title: 'Big O Notation Basics', description: 'Understanding time and space complexity', algorithm: 'bigOBasics' },
        { slug: 'amortized-analysis', title: 'Amortized Analysis', description: 'Dynamic arrays and average case analysis', algorithm: 'amortizedAnalysis' },
      ]
    },
    {
      id: 2,
      title: 'Maths & Recursion',
      slug: 'maths-recursion',
      priority: 'HIGH',
      topics: [
        { slug: 'recursion-basics', title: 'Recursion Fundamentals', description: 'Base cases, call stack, stack frames', algorithm: 'recursionBasics' },
        { slug: 'gcd-euclid', title: 'GCD - Euclid\'s Algorithm', description: 'Greatest Common Divisor with visualization', algorithm: 'gcdEuclid' },
      ]
    },
    {
      id: 3,
      title: 'Array & String',
      slug: 'array-string',
      priority: 'HIGH',
      topics: [
        { slug: 'array-traversal', title: 'Array Traversal Patterns', description: 'Basic loops and iterations', algorithm: 'arrayTraversal' },
        { slug: 'kadane', title: 'Kadane\'s Algorithm', description: 'Maximum subarray sum', algorithm: 'kadane' },
        { slug: 'matrix-traversal', title: 'Matrix Traversal', description: 'Row-major, column-major, spiral, diagonal', algorithm: 'matrixTraversal' },
      ]
    },
    {
      id: 4,
      title: 'Searching',
      slug: 'searching',
      priority: 'HIGH',
      topics: [
        { slug: 'linear-search', title: 'Linear Search', description: 'Basic sequential search', algorithm: 'linearSearch' },
        { slug: 'binary-search', title: 'Binary Search', description: 'Iterative and recursive', algorithm: 'binarySearch' },
        { slug: 'lower-upper-bounds', title: 'Lower and Upper Bounds', description: 'First/last occurrence', algorithm: 'lowerUpperBounds' },
        { slug: 'first-last-occurrence', title: 'First and Last Occurrence', description: 'Binary search variants', algorithm: 'firstLastOccurrence' },
        { slug: 'rotated-array-search', title: 'Search in Rotated Array', description: 'Modified binary search', algorithm: 'rotatedArraySearch' },
        { slug: 'binary-search-answer', title: 'Binary Search on Answer', description: 'Optimization problems', algorithm: 'binarySearchAnswer' },
      ]
    },
    {
      id: 5,
      title: 'Sorting',
      slug: 'sorting',
      priority: 'HIGH',
      topics: [
        { slug: 'bubble-sort', title: 'Bubble Sort', description: 'Simple comparison-based sorting with visualization', algorithm: 'bubbleSort' },
        { slug: 'insertion-sort', title: 'Insertion Sort', description: 'Simple comparison sort', algorithm: 'insertionSort' },
        { slug: 'merge-intervals', title: 'Merge Intervals', description: 'Sort and merge overlapping', algorithm: 'mergeIntervals' },
        { slug: 'meeting-rooms', title: 'Meeting Rooms I & II', description: 'Min rooms / can attend all', algorithm: 'meetingRooms' },
        { slug: 'move-zeroes', title: 'Move Zeroes', description: 'Two pointers in-place', algorithm: 'moveZeroes' },
        { slug: 'quick-sort', title: 'Quick Sort', description: 'Partition-based, in-place', algorithm: 'quickSort' },
        { slug: 'merge-sort', title: 'Merge Sort', description: 'Divide and conquer, stable O(n log n)', algorithm: 'mergeSort' },
      ]
    },
    {
      id: 6,
      title: 'Bit Manipulation',
      slug: 'bit-manipulation',
      priority: 'HIGH',
      topics: [
        { slug: 'bit-operations', title: 'Bit Manipulation', description: 'Bitwise tricks and techniques', algorithm: 'bitOperations' },
      ]
    },
    {
      id: 7,
      title: 'Hashing',
      slug: 'hashing',
      priority: 'HIGH',
      topics: [
        { slug: 'hash-map-basics', title: 'Hash Map Fundamentals', description: 'Insert, lookup, collision handling', algorithm: 'hashMapBasics' },
        { slug: 'frequency-count', title: 'Frequency Counting', description: 'Hash maps and counting sort', algorithm: 'frequencyCount' },
        { slug: 'frequency-table', title: 'Frequency Tables', description: 'Counting with hash maps', algorithm: 'frequencyTable' },
        { slug: 'two-sum', title: 'Two Sum', description: 'Hash map O(n) solution', algorithm: 'twoSum' },
        { slug: 'group-anagrams', title: 'Group Anagrams', description: 'Sorting keys or character counts', algorithm: 'groupAnagrams' },
        { slug: 'longest-consecutive', title: 'Longest Consecutive Sequence', description: 'O(n) with hash set', algorithm: 'longestConsecutive' },
      ]
    },
    {
      id: 8,
      title: 'Two-Pointer',
      slug: 'two-pointer',
      priority: 'HIGH',
      topics: [
        { slug: 'two-pointers', title: 'Two Pointers Technique', description: 'Opposite and same direction pointers', algorithm: 'twoPointers' },
      ]
    },
    {
      id: 9,
      title: 'Sliding Window',
      slug: 'sliding-window',
      priority: 'HIGH',
      topics: [
        { slug: 'sliding-window', title: 'Sliding Window', description: 'Fixed and variable window sizes', algorithm: 'slidingWindow' },
        { slug: 'longest-substring', title: 'Longest Substring Without Repeats', description: 'Sliding window with hash set', algorithm: 'longestSubstring' },
      ]
    },
    {
      id: 10,
      title: 'Prefix Sum',
      slug: 'prefix-sum',
      priority: 'HIGH',
      topics: [
        { slug: 'prefix-sums', title: 'Prefix Sums', description: 'Range sum queries in O(1)', algorithm: 'prefixSums' },
        { slug: 'subarray-sum-k', title: 'Subarray Sum Equals K', description: 'Prefix sums with hash map', algorithm: 'subarraySumK' },
        { slug: 'prefix-sum-map', title: 'Prefix Sums with Hash Map', description: 'Subarray sum problems', algorithm: 'prefixSumMap' },
      ]
    },
    {
      id: 11,
      title: 'Backtracking',
      slug: 'backtracking',
      priority: 'HIGH',
      topics: [
        { slug: 'subsets', title: 'Generate All Subsets', description: 'Bitmask and recursive approaches', algorithm: 'subsets' },
        { slug: 'permutations', title: 'Generate Permutations', description: 'Backtracking with swapping', algorithm: 'permutations' },
        { slug: 'combinations', title: 'Generate Combinations', description: 'Choose k from n', algorithm: 'combinations' },
        { slug: 'backtracking-basics', title: 'Backtracking Template', description: 'Choose, explore, un-choose', algorithm: 'backtrackingBasics' },
        { slug: 'combination-sum', title: 'Combination Sum', description: 'Target sum with candidates', algorithm: 'combinationSum' },
        { slug: 'word-search', title: 'Word Search (LeetCode 79)', description: 'DFS on 2D grid with backtracking', algorithm: 'wordSearch' },
      ]
    },
    {
      id: 12,
      title: 'Linked List',
      slug: 'linked-list',
      priority: 'HIGH',
      topics: [
        { slug: 'singly-linked-list', title: 'Singly Linked List', description: 'Node structure, insertion, deletion', algorithm: 'singlyLinkedList' },
        { slug: 'doubly-linked-list', title: 'Doubly Linked List', description: 'Prev/next pointers', algorithm: 'doublyLinkedList' },
        { slug: 'list-reverse', title: 'Reverse a Linked List', description: 'Iterative and recursive', algorithm: 'listReverse' },
        { slug: 'list-middle', title: 'Find Middle Node', description: 'Slow and fast pointers', algorithm: 'listMiddle' },
        { slug: 'cycle-detection', title: 'Cycle Detection', description: 'Floyd\'s Tortoise and Hare', algorithm: 'cycleDetection' },
        { slug: 'merge-sorted-lists', title: 'Merge Two Sorted Lists', description: 'Two pointer merge', algorithm: 'mergeSortedLists' },
      ]
    },
    {
      id: 13,
      title: 'Stack',
      slug: 'stack',
      priority: 'HIGH',
      topics: [
        { slug: 'stack-operations', title: 'Stack Operations', description: 'Push, pop, peek, size', algorithm: 'stackOperations', defaultInput: 'push 1, push 2, push 3, pop, peek' },
        { slug: 'balanced-parentheses', title: 'Balanced Parentheses', description: 'Stack-based validation', algorithm: 'balancedParentheses', defaultInput: '({[]})' },
        { slug: 'monotonic-stack', title: 'Monotonic Stack', description: 'Next greater/smaller element', algorithm: 'monotonicStack', defaultInput: '[2, 1, 4, 3]' },
        { slug: 'next-greater-element', title: 'Next Greater Element', description: 'Circular array variant', algorithm: 'nextGreaterElement', defaultInput: { array: [4, 5, 2, 25], mode: 'nextGreater' } },
      ]
    },
    {
      id: 14,
      title: 'Queue',
      slug: 'queue',
      priority: 'HIGH',
      topics: [
        { slug: 'queue-operations', title: 'Queue Operations', description: 'Enqueue, dequeue, front', algorithm: 'queueOperations', defaultInput: 'enqueue 1, enqueue 2, enqueue 3, dequeue, front' },
      ]
    },
    {
      id: 15,
      title: 'Deque',
      slug: 'deque',
      priority: 'HIGH',
      topics: [
        { slug: 'deque-operations', title: 'Deque Operations', description: 'Double-ended queue', algorithm: 'dequeOperations', defaultInput: 'addFirst 1, addLast 2, addFirst 3, removeFirst, removeLast' },
        { slug: 'sliding-window-max', title: 'Sliding Window Maximum', description: 'Deque optimization', algorithm: 'slidingWindowMax', defaultInput: { array: [1, 3, -1, -3, 5, 3, 6, 7], k: 3 } },
      ]
    },
    {
      id: 16,
      title: 'Binary Tree',
      slug: 'binary-tree',
      priority: 'HIGH',
      topics: [
        { slug: 'binary-tree-traversals', title: 'Tree Traversals (DFS)', description: 'Preorder, Inorder, Postorder', algorithm: 'treeTraversals' },
        { slug: 'level-order', title: 'Level Order Traversal (BFS)', description: 'Queue-based breadth-first', algorithm: 'levelOrder' },
        { slug: 'tree-height-diameter', title: 'Height and Diameter', description: 'Recursive depth calculation', algorithm: 'treeHeightDiameter' },
        { slug: 'tree-balance', title: 'Balanced Tree Check', description: 'Height-balanced validation', algorithm: 'treeBalance' },
        { slug: 'lca', title: 'Lowest Common Ancestor', description: 'Binary tree and BST', algorithm: 'lca' },
      ]
    },
    {
      id: 17,
      title: 'Binary Search Tree',
      slug: 'binary-search-tree',
      priority: 'HIGH',
      topics: [
        { slug: 'bst-search-insert', title: 'BST Search and Insert', description: 'Logarithmic operations', algorithm: 'bstSearchInsert' },
        { slug: 'bst-validate', title: 'Validate BST', description: 'Range-based validation', algorithm: 'bstValidate' },
        { slug: 'bst-kth-smallest', title: 'Kth Smallest in BST', description: 'Inorder traversal counter', algorithm: 'bstKthSmallest' },
      ]
    },
    {
      id: 18,
      title: 'Heap',
      slug: 'heap',
      priority: 'HIGH',
      topics: [
        { slug: 'min-heap', title: 'Min Heap', description: 'Heapify, insert, extract-min', algorithm: 'minHeap' },
        { slug: 'max-heap', title: 'Max Heap', description: 'Heapify, insert, extract-max', algorithm: 'maxHeap' },
        { slug: 'heap-operations', title: 'Heap Operations Visualized', description: 'Sift up, sift down, build heap', algorithm: 'heapOperations' },
        { slug: 'priority-queue', title: 'PriorityQueue Usage', description: 'Java PriorityQueue and custom comparators', algorithm: 'priorityQueue' },
        { slug: 'kth-largest', title: 'Kth Largest Element', description: 'Min heap of size k', algorithm: 'kthLargest' },
        { slug: 'merge-sorted-lists-heap', title: 'Merge K Sorted Lists', description: 'Heap-based k-way merge', algorithm: 'mergeKSortedLists' },
      ]
    },
    {
      id: 19,
      title: 'Graph',
      slug: 'graph',
      priority: 'HIGH',
      topics: [
        { slug: 'graph-representation', title: 'Graph Representation', description: 'Adjacency list vs matrix', algorithm: 'graphRepresentation' },
        { slug: 'bfs', title: 'Breadth-First Search', description: 'Queue-based level traversal', algorithm: 'bfs', defaultInput: { edges: [['A','B'],['A','C'],['B','D'],['B','E'],['C','F'],['E','F']], start: 'A' } },
        { slug: 'dfs', title: 'Depth-First Search', description: 'Recursive and iterative', algorithm: 'dfs' },
        { slug: 'number-of-islands', title: 'Number of Islands', description: 'DFS/BFS on grid', algorithm: 'numberOfIslands' },
        { slug: 'connected-components', title: 'Connected Components', description: 'DFS/BFS labeling', algorithm: 'connectedComponents' },
        { slug: 'cycle-detection-graph', title: 'Cycle Detection in Graph', description: 'DFS with visited states', algorithm: 'cycleDetectionGraph' },
        { slug: 'topological-sort', title: 'Topological Sort', description: 'Kahn\'s algorithm (BFS) and DFS', algorithm: 'topologicalSort' },
        { slug: 'course-schedule', title: 'Course Schedule (Topological)', description: 'Cycle detection in directed graph', algorithm: 'courseSchedule' },
        { slug: 'dijkstra', title: 'Dijkstra\'s Algorithm', description: 'Shortest path with priority queue', algorithm: 'dijkstra' },
        { slug: 'bellman-ford', title: 'Bellman-Ford', description: 'Shortest path with negative edges', algorithm: 'bellmanFord' },
        { slug: 'disjoint-sets', title: 'Disjoint Set Union (DSU)', description: 'Union-find with path compression', algorithm: 'disjointSets' },
        { slug: 'mst', title: 'Minimum Spanning Tree', description: 'Prim\'s and Kruskal\'s algorithms', algorithm: 'mst' },
      ]
    },
    {
      id: 20,
      title: 'Greedy',
      slug: 'greedy',
      priority: 'MEDIUM',
      topics: [
        { slug: 'greedy-choice', title: 'Greedy Choice Property', description: 'When greedy works', algorithm: 'greedyChoice' },
        { slug: 'interval-scheduling', title: 'Interval Scheduling', description: 'Earliest finish time', algorithm: 'intervalScheduling' },
      ]
    },
    {
      id: 21,
      title: 'Dynamic Programming',
      slug: 'dynamic-programming',
      priority: 'HIGH',
      topics: [
        { slug: 'dp-basics', title: 'DP Fundamentals', description: 'Overlapping subproblems, optimal substructure', algorithm: 'dpBasics' },
        { slug: 'memoization', title: 'Memoization (Top-Down)', description: 'Recursive with cache', algorithm: 'memoization' },
        { slug: 'tabulation', title: 'Tabulation (Bottom-Up)', description: 'Iterative table filling', algorithm: 'tabulation' },
        { slug: 'space-optimization', title: 'Space Optimization', description: 'Rolling arrays, variables', algorithm: 'spaceOptimization' },
        { slug: 'climbing-stairs', title: 'Climbing Stairs', description: 'Fibonacci-like DP', algorithm: 'climbingStairs' },
        { slug: 'house-robber', title: 'House Robber', description: 'Max non-adjacent sum', algorithm: 'houseRobber' },
        { slug: 'coin-change', title: 'Coin Change', description: 'Min coins for amount', algorithm: 'coinChange' },
        { slug: 'lcs', title: 'Longest Common Subsequence', description: '2D DP on strings', algorithm: 'lcs' },
        { slug: 'grid-dp', title: 'Grid DP (Min Path Sum)', description: 'DP on 2D grids: min path sum and unique paths', algorithm: 'gridDP' },
        { slug: 'knapsack', title: '0/1 Knapsack', description: '2D DP with weight/value', algorithm: 'knapsack' },
        { slug: 'lis', title: 'Longest Increasing Subsequence', description: 'O(n log n) with binary search', algorithm: 'lis' },
      ]
    },
    {
      id: 22,
      title: 'Number Theory',
      slug: 'number-theory',
      priority: 'MEDIUM',
      topics: [
        { slug: 'sieve-eratosthenes', title: 'Sieve of Eratosthenes', description: 'Finding all primes up to n', algorithm: 'sieveEratosthenes' },
        { slug: 'modular-arithmetic', title: 'Modular Arithmetic', description: 'Modular exponentiation and properties', algorithm: 'modularArithmetic' },
      ]
    },
    {
      id: 23,
      title: 'Trie',
      slug: 'trie',
      priority: 'LOW',
      topics: [
        { slug: 'trie', title: 'Trie (Prefix Tree)', description: 'String storage and search', algorithm: 'trie' },
      ]
    },
    {
      id: 24,
      title: 'Range Query',
      slug: 'range-query',
      priority: 'LOW',
      topics: [
        { slug: 'segment-tree', title: 'Segment Tree', description: 'Range queries and updates', algorithm: 'segmentTree' },
        { slug: 'fenwick-tree', title: 'Fenwick Tree (BIT)', description: 'Point update, range query', algorithm: 'fenwickTree' },
      ]
    }
  ],
  // Topic lookup by slug
  topicsBySlug: {},

  // Algorithm implementations mapping
  algorithms: {}
};

// Build lookup maps
SYLLABUS.units.forEach(unit => {
  unit.topics.forEach(topic => {
    SYLLABUS.topicsBySlug[topic.slug] = { ...topic, unitId: unit.id, unitTitle: unit.title, unitSlug: unit.slug, priority: unit.priority };
  });
});

/**
 * Get topic by slug
 */
function getTopic(slug) {
  return SYLLABUS.topicsBySlug[slug] || null;
}

/**
 * Get all topics for a unit
 */
function getUnitTopics(unitId) {
  const unit = SYLLABUS.units.find(u => u.id === unitId);
  return unit ? unit.topics : [];
}

/**
 * Get all units
 */
function getAllUnits() {
  return SYLLABUS.units;
}

/**
 * Search topics by query
 */
function searchTopics(query) {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  
  const results = [];
  for (const [slug, topic] of Object.entries(SYLLABUS.topicsBySlug)) {
    const title = topic.title.toLowerCase();
    const desc = topic.description.toLowerCase();
    if (title.includes(q) || desc.includes(q) || slug.includes(q)) {
      results.push({ ...topic, slug });
    }
  }
  return results;
}

/**
 * Get topic progress (from localStorage)
 */
function getTopicProgress(slug) {
  const progress = JSON.parse(localStorage.getItem('dsa_topic_progress') || '{}');
  return progress[slug] || { status: 'not-started', stepsCompleted: 0, lastVisited: null };
}

/**
 * Update topic progress
 */
function updateTopicProgress(slug, data) {
  const progress = JSON.parse(localStorage.getItem('dsa_topic_progress') || '{}');
  progress[slug] = { ...progress[slug], ...data, lastVisited: Date.now() };
  localStorage.setItem('dsa_topic_progress', JSON.stringify(progress));
}

/**
 * Register an algorithm implementation
 */
function registerAlgorithm(slug, generatorModule) {
  SYLLABUS.algorithms[slug] = generatorModule;
}

/**
 * Get algorithm generator (supports both sync and async)
 */
function getAlgorithm(slug) {
  return SYLLABUS.algorithms[slug] || null;
}

/**
 * Load algorithm module dynamically
 */
async function loadAlgorithmModule(slug) {
  // Map of topic slugs to algorithm module paths
  const algorithmMap = {
    'big-o-basics': './algorithms/bigOBasics.js',
    'amortized-analysis': './algorithms/amortizedAnalysis.js',
    'array-traversal': './algorithms/arrayTraversal.js',
    'frequency-count': './algorithms/hashMapBasics.js',
    'matrix-traversal': './algorithms/matrixTraversal.js',
    'first-last-occurrence': './algorithms/lowerUpperBounds.js',
    'graph-representation': './algorithms/graphBFS.js',
    'bubble-sort': './algorithms/bubbleSort.js',
    'binary-search': './algorithms/binarySearch.js',
    'merge-sort': './algorithms/mergeSort.js',
    'quick-sort': './algorithms/quickSort.js',
    'kadane': './algorithms/kadane.js',
    'two-pointers': './algorithms/twoPointers.js',
    'sliding-window': './algorithms/slidingWindow.js',
    'list-reverse': './algorithms/linkedListOps.js',
    'list-middle': './algorithms/linkedListOps.js',
    'cycle-detection': './algorithms/linkedListOps.js',
    'merge-sorted-lists': './algorithms/linkedListOps.js',
    // Unit 01
    'gcd-euclid': './algorithms/gcdEuclid.js',
    'sieve-eratosthenes': './algorithms/sieveEratosthenes.js',
    'bit-operations': './algorithms/bitOperations.js',
    'modular-arithmetic': './algorithms/modularArithmetic.js',
    // Unit 02
    'prefix-sums': './algorithms/prefixSums.js',
    'linear-search': './algorithms/linearSearch.js',
    'insertion-sort': './algorithms/insertionSort.js',
    'recursion-basics': './algorithms/recursionBasics.js',
    'move-zeroes': './algorithms/twoPointers.js',
    'longest-substring': './algorithms/slidingWindow.js',
    'subarray-sum-k': './algorithms/prefixSums.js',
    // Unit 03
    'lower-upper-bounds': './algorithms/lowerUpperBounds.js',
    'rotated-array-search': './algorithms/rotatedArraySearch.js',
    'binary-search-answer': './algorithms/binarySearchAnswer.js',
    // Unit 04
    'subsets': './algorithms/subsets.js',
    'permutations': './algorithms/permutations.js',
    'combinations': './algorithms/combinations.js',
    'backtracking-basics': './algorithms/backtrackingBasics.js',
    'combination-sum': './algorithms/combinationSum.js',
    'word-search': './algorithms/wordSearch.js',
    // Unit 05
    'singly-linked-list': './algorithms/singlyLinkedList.js',
    'doubly-linked-list': './algorithms/doublyLinkedList.js',
    // Unit 06
    'stack-operations': './algorithms/stackOperations.js',
    'queue-operations': './algorithms/queueOperations.js',
    'deque-operations': './algorithms/dequeOperations.js',
    'balanced-parentheses': './algorithms/stackOperations.js',
    'monotonic-stack': './algorithms/monotonicStack.js',
    'sliding-window-max': `./algorithms/queueOperations_v2.js?v=${Date.now()}`,
    'next-greater-element': `./algorithms/stackOperations.js?v=${Date.now()}`,
    // Unit 07
    'hash-map-basics': './algorithms/hashMapBasics.js',
    'frequency-table': './algorithms/hashMapBasics.js',
    'prefix-sum-map': './algorithms/prefixSumMap.js',
    'two-sum': './algorithms/hashMapBasics.js',
    'group-anagrams': './algorithms/hashMapBasics.js',
    'longest-consecutive': './algorithms/longestConsecutive.js',
    // Unit 08
    'binary-tree-traversals': './algorithms/treeTraversals.js',
    'level-order': './algorithms/treeTraversals.js',
    'tree-height-diameter': './algorithms/treeHeightDiameter.js',
    'tree-balance': './algorithms/treeBalance.js',
    'lca': './algorithms/lca.js',
    'bst-search-insert': './algorithms/bstSearchInsert.js',
    'bst-validate': './algorithms/bstValidate.js',
    'bst-kth-smallest': './algorithms/bstKthSmallest.js',
    // Unit 09
    'min-heap': './algorithms/heapOperations.js',
    'max-heap': './algorithms/heapOperations.js',
    'priority-queue': './algorithms/priorityQueue.js',
    'heap-operations': './algorithms/heapOperations.js',
    'kth-largest': './algorithms/heapOperations.js',
    'merge-sorted-lists-heap': './algorithms/mergeKSortedLists.js',
    // Unit 10
    'bfs': `./algorithms/graphBFS.js?v=${Date.now()}`,
    'dfs': './algorithms/dfs.js',
    'connected-components': './algorithms/connectedComponents.js',
    'cycle-detection-graph': './algorithms/cycleDetectionGraph.js',
    'topological-sort': './algorithms/topologicalSort.js',
    'dijkstra': './algorithms/dijkstra.js',
    'disjoint-sets': './algorithms/disjointSets.js',
    'number-of-islands': './algorithms/numberOfIslands.js',
    'course-schedule': './algorithms/courseSchedule.js',
    // Unit 11
    'greedy-choice': './algorithms/greedyChoice.js',
    'interval-scheduling': './algorithms/intervalScheduling.js',
    'merge-intervals': './algorithms/intervalScheduling.js',
    'meeting-rooms': './algorithms/meetingRooms.js',
    // Unit 12
    'dp-basics': './algorithms/dpBasics.js',
    'memoization': './algorithms/memoization.js',
    'tabulation': './algorithms/tabulation.js',
    'space-optimization': './algorithms/spaceOptimization.js',
    'climbing-stairs': './algorithms/climbingStairs.js',
    'house-robber': './algorithms/houseRobber.js',
    'coin-change': './algorithms/coinChange.js',
    'lcs': './algorithms/lcs.js',
    'lis': './algorithms/lis.js',
    'knapsack': './algorithms/knapsack.js',
    'grid-dp': './algorithms/gridDP.js',
    // Unit 13
    'trie': './algorithms/trie.js',
    'mst': './algorithms/mst.js',
    'bellman-ford': './algorithms/bellmanFord.js',
    'fenwick-tree': './algorithms/fenwickTree.js',
    'segment-tree': './algorithms/segmentTree.js',
  };
  
  const modulePath = algorithmMap[slug];
  if (!modulePath) return null;
  
  try {
    const importPath = modulePath.includes('?') ? modulePath : `${modulePath}?v=${Date.now()}`;
    const module = await import(importPath);
    // Register the generate function based on algorithm
    let generateFn = null;
    
    if (slug === 'bubble-sort') generateFn = module.generateBubbleSortSteps;
    else if (slug === 'binary-search') generateFn = module.generateBinarySearchSteps;
    else if (slug === 'merge-sort') generateFn = module.generateMergeSortSteps;
    else if (slug === 'quick-sort') generateFn = module.generateQuickSortSteps;
    else if (slug === 'kadane') generateFn = module.generateKadaneSteps;
    else if (slug === 'two-pointers') generateFn = module.generateTwoPointersSteps;
    else if (slug === 'sliding-window') generateFn = module.generateSlidingWindowSteps;
    else if (['list-reverse', 'list-middle', 'cycle-detection', 'merge-sorted-lists'].includes(slug)) {
      generateFn = module.generateLinkedListSteps;
    }
    // All algorithms
    else if (slug === 'gcd-euclid') generateFn = module.generateGcdEuclidSteps;
    else if (slug === 'sieve-eratosthenes') generateFn = module.generateSieveSteps;
    else if (slug === 'bit-operations') generateFn = module.generateBitOperationsSteps;
    else if (slug === 'modular-arithmetic') generateFn = module.generateModularArithmeticSteps;
    else if (slug === 'prefix-sums') generateFn = module.generatePrefixSumsSteps;
    else if (slug === 'linear-search') generateFn = module.generateLinearSearchSteps;
    else if (slug === 'insertion-sort') generateFn = module.generateInsertionSortSteps;
    else if (slug === 'recursion-basics') generateFn = module.generateRecursionSteps;
    else if (slug === 'move-zeroes') generateFn = module.generateTwoPointersSteps;
    else if (slug === 'longest-substring') generateFn = module.generateSlidingWindowSteps;
    else if (slug === 'subarray-sum-k') generateFn = module.generatePrefixSumsSteps;
    else if (slug === 'lower-upper-bounds') generateFn = module.generateBoundsSteps;
    else if (slug === 'rotated-array-search') generateFn = module.generateRotatedSearchSteps;
    else if (slug === 'binary-search-answer') generateFn = module.generateBinarySearchAnswerSteps;
    else if (slug === 'subsets') generateFn = module.generateSubsetsSteps;
    else if (slug === 'permutations') generateFn = module.generatePermutationsSteps;
    else if (slug === 'combinations') generateFn = module.generateCombinationsSteps;
    else if (slug === 'backtracking-basics') generateFn = module.generateBacktrackingBasicsSteps;
    else if (slug === 'combination-sum') generateFn = module.generateCombinationSumSteps;
    else if (slug === 'word-search') generateFn = module.generateWordSearchSteps;
    else if (slug === 'singly-linked-list') generateFn = module.generateSinglyLinkedListSteps;
    else if (slug === 'doubly-linked-list') generateFn = module.generateDoublyLinkedListSteps;
    else if (slug === 'list-reverse' || slug === 'list-middle' || slug === 'cycle-detection' || slug === 'merge-sorted-lists') generateFn = module.generateLinkedListSteps;
    else if (slug === 'stack-operations') generateFn = module.generateStackSteps;
    else if (slug === 'queue-operations') generateFn = module.generateQueueSteps;
    else if (slug === 'deque-operations') generateFn = module.generateDequeSteps;
    else if (slug === 'balanced-parentheses') generateFn = module.generateStackSteps;
    else if (slug === 'monotonic-stack') generateFn = module.generateMonotonicStackSteps;
    else if (slug === 'sliding-window-max') generateFn = module.generateQueueSteps;
    else if (slug === 'next-greater-element') generateFn = module.generateStackSteps;
    else if (slug === 'hash-map-basics') generateFn = module.generateHashMapSteps;
    else if (slug === 'frequency-table') generateFn = module.generateHashMapSteps;
    else if (slug === 'prefix-sum-map') generateFn = module.generatePrefixSumMapSteps;
    else if (slug === 'two-sum') generateFn = module.generateHashMapSteps;
    else if (slug === 'group-anagrams') generateFn = module.generateHashMapSteps;
    else if (slug === 'longest-consecutive') generateFn = module.generateLongestConsecutiveSteps;
    else if (slug === 'binary-tree-traversals' || slug === 'level-order') generateFn = module.generateTreeTraversalSteps;
    else if (slug === 'tree-height-diameter') generateFn = module.generateTreeHeightDiameterSteps;
    else if (slug === 'tree-balance') generateFn = module.generateTreeBalanceSteps;
    else if (slug === 'lca') generateFn = module.generateLCASteps;
    else if (slug === 'bst-search-insert') generateFn = module.generateBSTSearchInsertSteps;
    else if (slug === 'bst-validate') generateFn = module.generateBSTValidateSteps;
    else if (slug === 'bst-kth-smallest') generateFn = module.generateBSTKthSmallestSteps;
    else if (slug === 'min-heap' || slug === 'max-heap' || slug === 'kth-largest' || slug === 'heap-operations') generateFn = module.generateHeapSteps;
    else if (slug === 'priority-queue') generateFn = module.generatePriorityQueueSteps;
    else if (slug === 'merge-sorted-lists-heap') generateFn = module.generateMergeKListsSteps;
    else if (slug === 'bfs' || slug === 'graph-representation') generateFn = module.generateGraphBFSSteps;
    else if (slug === 'dfs') generateFn = module.generateDFSSteps;
    else if (slug === 'connected-components') generateFn = module.generateConnectedComponentsSteps;
    else if (slug === 'cycle-detection-graph') generateFn = module.generateCycleDetectionGraphSteps;
    else if (slug === 'topological-sort') generateFn = module.generateTopologicalSortSteps;
    else if (slug === 'dijkstra') generateFn = module.generateDijkstraSteps;
    else if (slug === 'disjoint-sets') generateFn = module.generateDUSteps;
    else if (slug === 'number-of-islands') generateFn = module.generateNumberOfIslandsSteps;
    else if (slug === 'course-schedule') generateFn = module.generateCourseScheduleSteps;
    else if (slug === 'greedy-choice') generateFn = module.generateGreedyChoiceSteps;
    else if (slug === 'interval-scheduling' || slug === 'merge-intervals') generateFn = module.generateIntervalSchedulingSteps;
    else if (slug === 'meeting-rooms') generateFn = module.generateMeetingRoomsSteps;
    else if (slug === 'dp-basics') generateFn = module.generateDPBasicsSteps;
    else if (slug === 'memoization') generateFn = module.generateMemoizationSteps;
    else if (slug === 'tabulation') generateFn = module.generateTabulationSteps;
    else if (slug === 'space-optimization') generateFn = module.generateSpaceOptimizationSteps;
    else if (slug === 'climbing-stairs') generateFn = module.generateClimbingStairsSteps;
    else if (slug === 'house-robber') generateFn = module.generateHouseRobberSteps;
    else if (slug === 'coin-change') generateFn = module.generateCoinChangeSteps;
    else if (slug === 'lcs') generateFn = module.generateLCSSteps;
    else if (slug === 'lis') generateFn = module.generateLISSteps;
    else if (slug === 'knapsack') generateFn = module.generateKnapsackSteps;
    else if (slug === 'grid-dp') generateFn = module.generateGridDPSteps;
    else if (slug === 'trie') generateFn = module.generateTrieSteps;
    else if (slug === 'mst') generateFn = module.generateMSTSteps;
    else if (slug === 'bellman-ford') generateFn = module.generateBellmanFordSteps;
    else if (slug === 'fenwick-tree') generateFn = module.generateFenwickTreeSteps;
    else if (slug === 'segment-tree') generateFn = module.generateSegmentTreeSteps;
    else if (slug === 'big-o-basics') generateFn = module.generateBigOBasicsSteps;
    else if (slug === 'amortized-analysis') generateFn = module.generateAmortizedSteps;
    else if (slug === 'array-traversal') generateFn = module.generateArrayTraversalSteps;
    else if (slug === 'frequency-count') generateFn = module.generateHashMapSteps;
    else if (slug === 'matrix-traversal') generateFn = module.generateMatrixTraversalSteps;
    else if (slug === 'first-last-occurrence') generateFn = module.generateBoundsSteps;
    else if (slug === 'graph-representation') generateFn = module.generateGraphBFSSteps;
    else if (module.generateBigOBasicsSteps) generateFn = module.generateBigOBasicsSteps;
    else if (module.generateAmortizedSteps) generateFn = module.generateAmortizedSteps;
    else if (module.generateArrayTraversalSteps) generateFn = module.generateArrayTraversalSteps;
    else if (module.generateMatrixTraversalSteps) generateFn = module.generateMatrixTraversalSteps;
    else if (module.generateBubbleSortSteps) generateFn = module.generateBubbleSortSteps;
    else if (module.generateBinarySearchSteps) generateFn = module.generateBinarySearchSteps;
    else if (module.generateMergeSortSteps) generateFn = module.generateMergeSortSteps;
    else if (module.generateQuickSortSteps) generateFn = module.generateQuickSortSteps;
    else if (module.generateKadaneSteps) generateFn = module.generateKadaneSteps;
    else if (module.generateTwoPointersSteps) generateFn = module.generateTwoPointersSteps;
    else if (module.generateSlidingWindowSteps) generateFn = module.generateSlidingWindowSteps;
    else if (module.generateLinkedListSteps) generateFn = module.generateLinkedListSteps;
    else if (module.generateGcdEuclidSteps) generateFn = module.generateGcdEuclidSteps;
    else if (module.generateSieveSteps) generateFn = module.generateSieveSteps;
    else if (module.generateBitOperationsSteps) generateFn = module.generateBitOperationsSteps;
    else if (module.generateModularArithmeticSteps) generateFn = module.generateModularArithmeticSteps;
    else if (module.generatePrefixSumsSteps) generateFn = module.generatePrefixSumsSteps;
    else if (module.generateLinearSearchSteps) generateFn = module.generateLinearSearchSteps;
    else if (module.generateInsertionSortSteps) generateFn = module.generateInsertionSortSteps;
    else if (module.generateRecursionSteps) generateFn = module.generateRecursionSteps;
    else if (module.generateStackSteps) generateFn = module.generateStackSteps;
    else if (module.generateQueueSteps) generateFn = module.generateQueueSteps;
    else if (module.generateHashMapSteps) generateFn = module.generateHashMapSteps;
    else if (module.generateTreeTraversalSteps) generateFn = module.generateTreeTraversalSteps;
    else if (module.generateHeapSteps) generateFn = module.generateHeapSteps;
    else if (module.generateGraphBFSSteps) generateFn = module.generateGraphBFSSteps;
    else if (module.generateBoundsSteps) generateFn = module.generateBoundsSteps;
    else if (module.generateRotatedSearchSteps) generateFn = module.generateRotatedSearchSteps;
    else if (module.generateBinarySearchAnswerSteps) generateFn = module.generateBinarySearchAnswerSteps;
    else if (module.generateSubsetsSteps) generateFn = module.generateSubsetsSteps;
    else if (module.generatePermutationsSteps) generateFn = module.generatePermutationsSteps;
    else if (module.generateCombinationsSteps) generateFn = module.generateCombinationsSteps;
    else if (module.generateBacktrackingBasicsSteps) generateFn = module.generateBacktrackingBasicsSteps;
    else if (module.generateCombinationSumSteps) generateFn = module.generateCombinationSumSteps;
    else if (module.generateWordSearchSteps) generateFn = module.generateWordSearchSteps;
    else if (module.generateSinglyLinkedListSteps) generateFn = module.generateSinglyLinkedListSteps;
    else if (module.generateDoublyLinkedListSteps) generateFn = module.generateDoublyLinkedListSteps;
    else if (module.generateDequeSteps) generateFn = module.generateDequeSteps;
    else if (module.generateMonotonicStackSteps) generateFn = module.generateMonotonicStackSteps;
    else if (module.generatePrefixSumMapSteps) generateFn = module.generatePrefixSumMapSteps;
    else if (module.generateLongestConsecutiveSteps) generateFn = module.generateLongestConsecutiveSteps;
    else if (module.generateTreeHeightDiameterSteps) generateFn = module.generateTreeHeightDiameterSteps;
    else if (module.generateTreeBalanceSteps) generateFn = module.generateTreeBalanceSteps;
    else if (module.generateLCASteps) generateFn = module.generateLCASteps;
    else if (module.generateBSTSearchInsertSteps) generateFn = module.generateBSTSearchInsertSteps;
    else if (module.generateBSTValidateSteps) generateFn = module.generateBSTValidateSteps;
    else if (module.generateBSTKthSmallestSteps) generateFn = module.generateBSTKthSmallestSteps;
    else if (module.generatePriorityQueueSteps) generateFn = module.generatePriorityQueueSteps;
    else if (module.generateMergeKListsSteps) generateFn = module.generateMergeKListsSteps;
    else if (module.generateDFSSteps) generateFn = module.generateDFSSteps;
    else if (module.generateConnectedComponentsSteps) generateFn = module.generateConnectedComponentsSteps;
    else if (module.generateCycleDetectionGraphSteps) generateFn = module.generateCycleDetectionGraphSteps;
    else if (module.generateTopologicalSortSteps) generateFn = module.generateTopologicalSortSteps;
    else if (module.generateDijkstraSteps) generateFn = module.generateDijkstraSteps;
    else if (module.generateDUSteps) generateFn = module.generateDUSteps;
    else if (module.generateNumberOfIslandsSteps) generateFn = module.generateNumberOfIslandsSteps;
    else if (module.generateCourseScheduleSteps) generateFn = module.generateCourseScheduleSteps;
    else if (module.generateGreedyChoiceSteps) generateFn = module.generateGreedyChoiceSteps;
    else if (module.generateIntervalSchedulingSteps) generateFn = module.generateIntervalSchedulingSteps;
    else if (module.generateMeetingRoomsSteps) generateFn = module.generateMeetingRoomsSteps;
    else if (module.generateDPBasicsSteps) generateFn = module.generateDPBasicsSteps;
    else if (module.generateMemoizationSteps) generateFn = module.generateMemoizationSteps;
    else if (module.generateTabulationSteps) generateFn = module.generateTabulationSteps;
    else if (module.generateSpaceOptimizationSteps) generateFn = module.generateSpaceOptimizationSteps;
    else if (module.generateClimbingStairsSteps) generateFn = module.generateClimbingStairsSteps;
    else if (module.generateHouseRobberSteps) generateFn = module.generateHouseRobberSteps;
    else if (module.generateCoinChangeSteps) generateFn = module.generateCoinChangeSteps;
    else if (module.generateLCSSteps) generateFn = module.generateLCSSteps;
    else if (module.generateLISSteps) generateFn = module.generateLISSteps;
    else if (module.generateKnapsackSteps) generateFn = module.generateKnapsackSteps;
    else if (module.generateGridDPSteps) generateFn = module.generateGridDPSteps;
    else if (module.generateTrieSteps) generateFn = module.generateTrieSteps;
    else if (module.generateMSTSteps) generateFn = module.generateMSTSteps;
    else if (module.generateBellmanFordSteps) generateFn = module.generateBellmanFordSteps;
    else if (module.generateFenwickTreeSteps) generateFn = module.generateFenwickTreeSteps;
    else if (module.generateSegmentTreeSteps) generateFn = module.generateSegmentTreeSteps;
    else if (module.default && module.default.generate) generateFn = module.default.generate;
    else if (module.generate) generateFn = module.generate;
    
    if (generateFn) {
      SYLLABUS.algorithms[slug] = { generate: generateFn };
    }
    return SYLLABUS.algorithms[slug];
  } catch (error) {
    console.warn(`Failed to load algorithm for ${slug}:`, error);
    return null;
  }
}

/**
 * Get or load algorithm generator
 */
async function getOrLoadAlgorithm(slug) {
  let algo = getAlgorithm(slug);
  if (!algo) {
    algo = await loadAlgorithmModule(slug);
  }
  return algo;
}

// Export
window.DSA = window.DSA || {};
window.DSA.syllabus = {
  SYLLABUS,
  getTopic,
  getUnitTopics,
  getAllUnits,
  searchTopics,
  getTopicProgress,
  updateTopicProgress,
  registerAlgorithm,
  getAlgorithm,
  getOrLoadAlgorithm,
  loadAlgorithmModule
};

export { SYLLABUS, getTopic, getUnitTopics, getAllUnits, searchTopics, getTopicProgress, updateTopicProgress, registerAlgorithm, getAlgorithm, getOrLoadAlgorithm, loadAlgorithmModule };
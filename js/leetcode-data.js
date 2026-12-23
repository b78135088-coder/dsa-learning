/**
 * LeetCode Practice data - DSA lessons (LEETCODE_PRACTICE) and Programming /
 * language lessons (PROGRAMMING_PRACTICE).
 * Curated per topic: problems chosen because they genuinely test that topic's
 * core idea, ordered Easy -> Medium -> Hard, one honest tutor hint each.
 * Count varies by topic quality (flagships only where LeetCode offers few
 * genuine problems; topics with no honest LeetCode analogue carry a note
 * instead of a forced link). Every entry's number/title/slug/difficulty was
 * cross-checked on 2026-12-23 against a LeetCode problem-list snapshot
 * (the leetcode.cn mirror of leetcode.com/api/problems/all) and premium-only
 * problems are excluded.
 * Structure: { [topicSlug]: { note?: string, problems: [{n,t,s,d,url,hint}] } }
 */

export const LEETCODE_PRACTICE = {
 "big-o-basics": {
  "problems": [
   {
    "n": 121,
    "t": "Best Time to Buy and Sell Stock",
    "s": "best-time-to-buy-and-sell-stock",
    "d": "Easy",
    "url": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
    "hint": "Best time to buy/sell: compare all pairs O(n^2) vs one pass keeping the cheapest price"
   },
   {
    "n": 1,
    "t": "Two Sum",
    "s": "two-sum",
    "d": "Easy",
    "url": "https://leetcode.com/problems/two-sum/",
    "hint": "Two Sum brute force first - feel the O(n^2) cost; the O(n) hash trick comes in the Hashing unit"
   }
  ],
  "note": "Preview picks: solve 1 by brute force now, revisit it in the Hashing unit for the fast way."
 },
 "array-traversal": {
  "problems": [
   {
    "n": 485,
    "t": "Max Consecutive Ones",
    "s": "max-consecutive-ones",
    "d": "Easy",
    "url": "https://leetcode.com/problems/max-consecutive-ones/",
    "hint": "One pass, count the current run of 1s, reset on 0"
   },
   {
    "n": 88,
    "t": "Merge Sorted Array",
    "s": "merge-sorted-array",
    "d": "Easy",
    "url": "https://leetcode.com/problems/merge-sorted-array/",
    "hint": "Walk both sorted arrays once with three pointers - no sorting needed"
   }
  ]
 },
 "amortized-analysis": {
  "problems": [
   {
    "n": 933,
    "t": "Number of Recent Calls",
    "s": "number-of-recent-calls",
    "d": "Easy",
    "url": "https://leetcode.com/problems/number-of-recent-calls/",
    "hint": "Recent calls in a queue: each ping enters and leaves once - total cost stays linear"
   },
   {
    "n": 232,
    "t": "Implement Queue using Stacks",
    "s": "implement-queue-using-stacks",
    "d": "Easy",
    "url": "https://leetcode.com/problems/implement-queue-using-stacks/",
    "hint": "Queue from two stacks: each element moves twice, so dequeue is cheap on average"
   },
   {
    "n": 146,
    "t": "LRU Cache",
    "s": "lru-cache",
    "d": "Medium",
    "url": "https://leetcode.com/problems/lru-cache/",
    "hint": "LRU cache: hash map + list give O(1) get/put on average (stretch preview)"
   }
  ],
  "note": "232 and 146 are previews - stacks/hash maps are taught properly later; the amortized idea is the point here."
 },
 "recursion-basics": {
  "problems": [
   {
    "n": 509,
    "t": "Fibonacci Number",
    "s": "fibonacci-number",
    "d": "Easy",
    "url": "https://leetcode.com/problems/fibonacci-number/",
    "hint": "Fibonacci the naive recursive way - count how the calls explode"
   },
   {
    "n": 231,
    "t": "Power of Two",
    "s": "power-of-two",
    "d": "Easy",
    "url": "https://leetcode.com/problems/power-of-two/",
    "hint": "Power of Two: recursion by repeatedly halving the number"
   },
   {
    "n": 206,
    "t": "Reverse Linked List",
    "s": "reverse-linked-list",
    "d": "Easy",
    "url": "https://leetcode.com/problems/reverse-linked-list/",
    "hint": "Reverse a linked list recursively: solve the rest, then re-link the head (full lesson in Linked Lists)"
   }
  ]
 },
 "gcd-euclid": {
  "problems": [
   {
    "n": 1071,
    "t": "Greatest Common Divisor of Strings",
    "s": "greatest-common-divisor-of-strings",
    "d": "Easy",
    "url": "https://leetcode.com/problems/greatest-common-divisor-of-strings/",
    "hint": "Greatest Common Divisor of Strings: the gcd idea hiding inside repeated strings"
   },
   {
    "n": 1979,
    "t": "Find Greatest Common Divisor of Array",
    "s": "find-greatest-common-divisor-of-array",
    "d": "Easy",
    "url": "https://leetcode.com/problems/find-greatest-common-divisor-of-array/",
    "hint": "Find GCD of the whole array by extending Euclid pairwise"
   },
   {
    "n": 1250,
    "t": "Check If It Is a Good Array",
    "s": "check-if-it-is-a-good-array",
    "d": "Hard",
    "url": "https://leetcode.com/problems/check-if-it-is-a-good-array/",
    "hint": "Good Array: gcd of all numbers equals 1 - when is that possible?"
   }
  ]
 },
 "bit-operations": {
  "problems": [
   {
    "n": 136,
    "t": "Single Number",
    "s": "single-number",
    "d": "Easy",
    "url": "https://leetcode.com/problems/single-number/",
    "hint": "Single Number: XOR cancels every pair, the lone number survives"
   },
   {
    "n": 268,
    "t": "Missing Number",
    "s": "missing-number",
    "d": "Easy",
    "url": "https://leetcode.com/problems/missing-number/",
    "hint": "Missing Number: XOR all numbers with positions 0..n"
   },
   {
    "n": 338,
    "t": "Counting Bits",
    "s": "counting-bits",
    "d": "Easy",
    "url": "https://leetcode.com/problems/counting-bits/",
    "hint": "Counting Bits: DP pattern - bits(n) from bits(n without its lowest bit)"
   },
   {
    "n": 371,
    "t": "Sum of Two Integers",
    "s": "sum-of-two-integers",
    "d": "Medium",
    "url": "https://leetcode.com/problems/sum-of-two-integers/",
    "hint": "Sum of Two Integers: add with XOR and carries, no + operator"
   },
   {
    "n": 201,
    "t": "Bitwise AND of Numbers Range",
    "s": "bitwise-and-of-numbers-range",
    "d": "Medium",
    "url": "https://leetcode.com/problems/bitwise-and-of-numbers-range/",
    "hint": "Bitwise AND of Numbers Range: shift both ends until they meet"
   }
  ]
 },
 "sieve-eratosthenes": {
  "problems": [
   {
    "n": 762,
    "t": "Prime Number of Set Bits in Binary Representation",
    "s": "prime-number-of-set-bits-in-binary-representation",
    "d": "Easy",
    "url": "https://leetcode.com/problems/prime-number-of-set-bits-in-binary-representation/",
    "hint": "Prime bits in binary: small-range primality check with a tiny prime set"
   },
   {
    "n": 204,
    "t": "Count Primes",
    "s": "count-primes",
    "d": "Medium",
    "url": "https://leetcode.com/problems/count-primes/",
    "hint": "Count Primes: the textbook sieve - cross out multiples"
   },
   {
    "n": 866,
    "t": "Prime Palindrome",
    "s": "prime-palindrome",
    "d": "Medium",
    "url": "https://leetcode.com/problems/prime-palindrome/",
    "hint": "Prime Palindrome: test candidates downward (sieve thinking on a small search)"
   }
  ]
 },
 "modular-arithmetic": {
  "problems": [
   {
    "n": 50,
    "t": "Pow(x, n)",
    "s": "powx-n",
    "d": "Medium",
    "url": "https://leetcode.com/problems/powx-n/",
    "hint": "Pow(x, n): binary exponentiation - square and multiply"
   },
   {
    "n": 372,
    "t": "Super Pow",
    "s": "super-pow",
    "d": "Medium",
    "url": "https://leetcode.com/problems/super-pow/",
    "hint": "Super Pow: exponentiation modulo m, huge exponent digit by digit"
   },
   {
    "n": 166,
    "t": "Fraction to Recurring Decimal",
    "s": "fraction-to-recurring-decimal",
    "d": "Medium",
    "url": "https://leetcode.com/problems/fraction-to-recurring-decimal/",
    "hint": "Fraction to recurring decimal: remainders repeat - watch the remainder cycle"
   }
  ]
 },
 "prefix-sums": {
  "problems": [
   {
    "n": 1480,
    "t": "Running Sum of 1d Array",
    "s": "running-sum-of-1d-array",
    "d": "Easy",
    "url": "https://leetcode.com/problems/running-sum-of-1d-array/",
    "hint": "Running Sum: the prefix list IS the answer"
   },
   {
    "n": 1732,
    "t": "Find the Highest Altitude",
    "s": "find-the-highest-altitude",
    "d": "Easy",
    "url": "https://leetcode.com/problems/find-the-highest-altitude/",
    "hint": "Highest Altitude: running total, track the maximum so far"
   },
   {
    "n": 303,
    "t": "Range Sum Query - Immutable",
    "s": "range-sum-query-immutable",
    "d": "Easy",
    "url": "https://leetcode.com/problems/range-sum-query-immutable/",
    "hint": "Range Sum Query: preprocess once, answer any range in O(1)"
   },
   {
    "n": 1588,
    "t": "Sum of All Odd Length Subarrays",
    "s": "sum-of-all-odd-length-subarrays",
    "d": "Easy",
    "url": "https://leetcode.com/problems/sum-of-all-odd-length-subarrays/",
    "hint": "Sum of odd-length subarrays: prefix sums make each query O(1)"
   },
   {
    "n": 862,
    "t": "Shortest Subarray with Sum at Least K",
    "s": "shortest-subarray-with-sum-at-least-k",
    "d": "Hard",
    "url": "https://leetcode.com/problems/shortest-subarray-with-sum-at-least-k/",
    "hint": "Shortest Subarray with Sum at Least K (Hard stretch): prefix sums + deque - negatives break plain windows"
   }
  ]
 },
 "two-pointers": {
  "problems": [
   {
    "n": 977,
    "t": "Squares of a Sorted Array",
    "s": "squares-of-a-sorted-array",
    "d": "Easy",
    "url": "https://leetcode.com/problems/squares-of-a-sorted-array/",
    "hint": "Squares of Sorted Array: biggest squares sit at both ends"
   },
   {
    "n": 11,
    "t": "Container With Most Water",
    "s": "container-with-most-water",
    "d": "Medium",
    "url": "https://leetcode.com/problems/container-with-most-water/",
    "hint": "Container With Most Water: move the shorter wall inward"
   },
   {
    "n": 15,
    "t": "3Sum",
    "s": "3sum",
    "d": "Medium",
    "url": "https://leetcode.com/problems/3sum/",
    "hint": "3Sum: sort, fix one number, two pointers for the pair"
   },
   {
    "n": 167,
    "t": "Two Sum II - Input Array Is Sorted",
    "s": "two-sum-ii-input-array-is-sorted",
    "d": "Medium",
    "url": "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/",
    "hint": "Two Sum II (sorted): opposite pointers converge on the target"
   },
   {
    "n": 42,
    "t": "Trapping Rain Water",
    "s": "trapping-rain-water",
    "d": "Hard",
    "url": "https://leetcode.com/problems/trapping-rain-water/",
    "hint": "Trapping Rain Water (Hard flagship): left/right maximums meet in the middle"
   }
  ]
 },
 "move-zeroes": {
  "problems": [
   {
    "n": 905,
    "t": "Sort Array By Parity",
    "s": "sort-array-by-parity",
    "d": "Easy",
    "url": "https://leetcode.com/problems/sort-array-by-parity/",
    "hint": "Sort Array By Parity: partition in place with a write pointer"
   },
   {
    "n": 283,
    "t": "Move Zeroes",
    "s": "move-zeroes",
    "d": "Easy",
    "url": "https://leetcode.com/problems/move-zeroes/",
    "hint": "Move Zeroes: slow/fast pointers compact non-zeros to the front"
   },
   {
    "n": 27,
    "t": "Remove Element",
    "s": "remove-element",
    "d": "Easy",
    "url": "https://leetcode.com/problems/remove-element/",
    "hint": "Remove Element: overwrite matches away, count the survivors"
   }
  ]
 },
 "kadane": {
  "problems": [
   {
    "n": 53,
    "t": "Maximum Subarray",
    "s": "maximum-subarray",
    "d": "Medium",
    "url": "https://leetcode.com/problems/maximum-subarray/",
    "hint": "Maximum Subarray: Kadane - keep the best sum ending here"
   },
   {
    "n": 152,
    "t": "Maximum Product Subarray",
    "s": "maximum-product-subarray",
    "d": "Medium",
    "url": "https://leetcode.com/problems/maximum-product-subarray/",
    "hint": "Maximum Product Subarray: track both max and min products (negatives flip them)"
   },
   {
    "n": 918,
    "t": "Maximum Sum Circular Subarray",
    "s": "maximum-sum-circular-subarray",
    "d": "Medium",
    "url": "https://leetcode.com/problems/maximum-sum-circular-subarray/",
    "hint": "Maximum Sum Circular Subarray: linear Kadane + total minus the min subarray"
   }
  ]
 },
 "sliding-window": {
  "problems": [
   {
    "n": 643,
    "t": "Maximum Average Subarray I",
    "s": "maximum-average-subarray-i",
    "d": "Easy",
    "url": "https://leetcode.com/problems/maximum-average-subarray-i/",
    "hint": "Maximum Average Subarray I: fixed-size window slide"
   },
   {
    "n": 209,
    "t": "Minimum Size Subarray Sum",
    "s": "minimum-size-subarray-sum",
    "d": "Medium",
    "url": "https://leetcode.com/problems/minimum-size-subarray-sum/",
    "hint": "Minimum Size Subarray Sum: grow the window, shrink while it qualifies"
   },
   {
    "n": 424,
    "t": "Longest Repeating Character Replacement",
    "s": "longest-repeating-character-replacement",
    "d": "Medium",
    "url": "https://leetcode.com/problems/longest-repeating-character-replacement/",
    "hint": "Longest Repeating Character Replacement: window + most frequent letter"
   },
   {
    "n": 567,
    "t": "Permutation in String",
    "s": "permutation-in-string",
    "d": "Medium",
    "url": "https://leetcode.com/problems/permutation-in-string/",
    "hint": "Permutation in String: sliding frequency counts compared to the pattern"
   },
   {
    "n": 76,
    "t": "Minimum Window Substring",
    "s": "minimum-window-substring",
    "d": "Hard",
    "url": "https://leetcode.com/problems/minimum-window-substring/",
    "hint": "Minimum Window Substring (Hard flagship): expand until valid, shrink to the minimum"
   }
  ]
 },
 "matrix-traversal": {
  "problems": [
   {
    "n": 867,
    "t": "Transpose Matrix",
    "s": "transpose-matrix",
    "d": "Easy",
    "url": "https://leetcode.com/problems/transpose-matrix/",
    "hint": "Transpose of Matrix: swap row and column indices"
   },
   {
    "n": 1572,
    "t": "Matrix Diagonal Sum",
    "s": "matrix-diagonal-sum",
    "d": "Easy",
    "url": "https://leetcode.com/problems/matrix-diagonal-sum/",
    "hint": "Matrix Diagonal Sum: walk both diagonals in one loop"
   },
   {
    "n": 54,
    "t": "Spiral Matrix",
    "s": "spiral-matrix",
    "d": "Medium",
    "url": "https://leetcode.com/problems/spiral-matrix/",
    "hint": "Spiral Matrix: shrink four walls step by step"
   },
   {
    "n": 73,
    "t": "Set Matrix Zeroes",
    "s": "set-matrix-zeroes",
    "d": "Medium",
    "url": "https://leetcode.com/problems/set-matrix-zeroes/",
    "hint": "Set Matrix Zeroes: markers in the first row/column remember zero rows"
   },
   {
    "n": 48,
    "t": "Rotate Image",
    "s": "rotate-image",
    "d": "Medium",
    "url": "https://leetcode.com/problems/rotate-image/",
    "hint": "Rotate Image: transpose, then reverse every row - in place"
   }
  ]
 },
 "hash-map-basics": {
  "problems": [
   {
    "n": 771,
    "t": "Jewels and Stones",
    "s": "jewels-and-stones",
    "d": "Easy",
    "url": "https://leetcode.com/problems/jewels-and-stones/",
    "hint": "Jewels and Stones: put jewels in a set, then count the hits"
   },
   {
    "n": 217,
    "t": "Contains Duplicate",
    "s": "contains-duplicate",
    "d": "Easy",
    "url": "https://leetcode.com/problems/contains-duplicate/",
    "hint": "Contains Duplicate: set membership while scanning"
   },
   {
    "n": 205,
    "t": "Isomorphic Strings",
    "s": "isomorphic-strings",
    "d": "Easy",
    "url": "https://leetcode.com/problems/isomorphic-strings/",
    "hint": "Isomorphic Strings: map characters pattern-to-text and back"
   },
   {
    "n": 242,
    "t": "Valid Anagram",
    "s": "valid-anagram",
    "d": "Easy",
    "url": "https://leetcode.com/problems/valid-anagram/",
    "hint": "Valid Anagram: frequency count of every character"
   },
   {
    "n": 219,
    "t": "Contains Duplicate II",
    "s": "contains-duplicate-ii",
    "d": "Easy",
    "url": "https://leetcode.com/problems/contains-duplicate-ii/",
    "hint": "Contains Duplicate II: set + small sliding window for near duplicates"
   }
  ]
 },
 "frequency-count": {
  "problems": [
   {
    "n": 387,
    "t": "First Unique Character in a String",
    "s": "first-unique-character-in-a-string",
    "d": "Easy",
    "url": "https://leetcode.com/problems/first-unique-character-in-a-string/",
    "hint": "First Unique Character: frequency first, then scan again"
   },
   {
    "n": 1636,
    "t": "Sort Array by Increasing Frequency",
    "s": "sort-array-by-increasing-frequency",
    "d": "Easy",
    "url": "https://leetcode.com/problems/sort-array-by-increasing-frequency/",
    "hint": "Sort Array by Increasing Frequency: count, then sort by count"
   },
   {
    "n": 451,
    "t": "Sort Characters By Frequency",
    "s": "sort-characters-by-frequency",
    "d": "Medium",
    "url": "https://leetcode.com/problems/sort-characters-by-frequency/",
    "hint": "Sort Characters By Frequency: bucket letters by their count"
   },
   {
    "n": 347,
    "t": "Top K Frequent Elements",
    "s": "top-k-frequent-elements",
    "d": "Medium",
    "url": "https://leetcode.com/problems/top-k-frequent-elements/",
    "hint": "Top K Frequent Elements: frequency map, then take the k most common"
   }
  ]
 },
 "frequency-table": {
  "problems": [
   {
    "n": 350,
    "t": "Intersection of Two Arrays II",
    "s": "intersection-of-two-arrays-ii",
    "d": "Easy",
    "url": "https://leetcode.com/problems/intersection-of-two-arrays-ii/",
    "hint": "Intersection of Two Arrays II: count one array, consume from the other"
   },
   {
    "n": 645,
    "t": "Set Mismatch",
    "s": "set-mismatch",
    "d": "Easy",
    "url": "https://leetcode.com/problems/set-mismatch/",
    "hint": "Set Mismatch: frequency reveals the duplicate and the missing number"
   },
   {
    "n": 1002,
    "t": "Find Common Characters",
    "s": "find-common-characters",
    "d": "Easy",
    "url": "https://leetcode.com/problems/find-common-characters/",
    "hint": "Find Common Characters: per-letter minimum counts across all words"
   },
   {
    "n": 442,
    "t": "Find All Duplicates in an Array",
    "s": "find-all-duplicates-in-an-array",
    "d": "Medium",
    "url": "https://leetcode.com/problems/find-all-duplicates-in-an-array/",
    "hint": "Find All Duplicates in an Array: counts expose every repeated value"
   }
  ]
 },
 "two-sum": {
  "problems": [
   {
    "n": 1,
    "t": "Two Sum",
    "s": "two-sum",
    "d": "Easy",
    "url": "https://leetcode.com/problems/two-sum/",
    "hint": "Two Sum: complement lookup in a hash map, one pass"
   },
   {
    "n": 1679,
    "t": "Max Number of K-Sum Pairs",
    "s": "max-number-of-k-sum-pairs",
    "d": "Medium",
    "url": "https://leetcode.com/problems/max-number-of-k-sum-pairs/",
    "hint": "Max Number of K-Sum Pairs: count the pairs that sum to k"
   },
   {
    "n": 18,
    "t": "4Sum",
    "s": "4sum",
    "d": "Medium",
    "url": "https://leetcode.com/problems/4sum/",
    "hint": "4Sum: sort + two pointers, extending the Two Sum idea"
   }
  ]
 },
 "longest-consecutive": {
  "problems": [
   {
    "n": 128,
    "t": "Longest Consecutive Sequence",
    "s": "longest-consecutive-sequence",
    "d": "Medium",
    "url": "https://leetcode.com/problems/longest-consecutive-sequence/",
    "hint": "Longest Consecutive Sequence: hash set, only extend runs from sequence starts"
   },
   {
    "n": 1004,
    "t": "Max Consecutive Ones III",
    "s": "max-consecutive-ones-iii",
    "d": "Medium",
    "url": "https://leetcode.com/problems/max-consecutive-ones-iii/",
    "hint": "Max Consecutive Ones III: longest run with at most k flips (sliding window)"
   }
  ],
  "note": "This pattern has one must-do flagship (128) - quality over filler; 1004 is its closest cousin."
 },
 "group-anagrams": {
  "problems": [
   {
    "n": 383,
    "t": "Ransom Note",
    "s": "ransom-note",
    "d": "Easy",
    "url": "https://leetcode.com/problems/ransom-note/",
    "hint": "Ransom Note: letter frequency counts - can the magazine supply the note?"
   },
   {
    "n": 49,
    "t": "Group Anagrams",
    "s": "group-anagrams",
    "d": "Medium",
    "url": "https://leetcode.com/problems/group-anagrams/",
    "hint": "Group Anagrams: sorted letters (or letter counts) as the group key"
   },
   {
    "n": 438,
    "t": "Find All Anagrams in a String",
    "s": "find-all-anagrams-in-a-string",
    "d": "Medium",
    "url": "https://leetcode.com/problems/find-all-anagrams-in-a-string/",
    "hint": "Find All Anagrams in a String: sliding window counts vs the pattern"
   }
  ]
 },
 "linear-search": {
  "problems": [
   {
    "n": 724,
    "t": "Find Pivot Index",
    "s": "find-pivot-index",
    "d": "Easy",
    "url": "https://leetcode.com/problems/find-pivot-index/",
    "hint": "Find Pivot Index: one total, then scan keeping the left sum"
   },
   {
    "n": 374,
    "t": "Guess Number Higher or Lower",
    "s": "guess-number-higher-or-lower",
    "d": "Easy",
    "url": "https://leetcode.com/problems/guess-number-higher-or-lower/",
    "hint": "Guess Number Lower or Higher: narrower search range each guess (binary-search preview)"
   },
   {
    "n": 852,
    "t": "Peak Index in a Mountain Array",
    "s": "peak-index-in-a-mountain-array",
    "d": "Medium",
    "url": "https://leetcode.com/problems/peak-index-in-a-mountain-array/",
    "hint": "Peak Index in a Mountain Array: scan uphill until the direction changes"
   }
  ],
  "note": "Warm-ups on purpose: feel linear scanning first - Unit 5 replaces it with binary search."
 },
 "binary-search": {
  "problems": [
   {
    "n": 704,
    "t": "Binary Search",
    "s": "binary-search",
    "d": "Easy",
    "url": "https://leetcode.com/problems/binary-search/",
    "hint": "Binary Search: the plain half-interval search"
   },
   {
    "n": 35,
    "t": "Search Insert Position",
    "s": "search-insert-position",
    "d": "Easy",
    "url": "https://leetcode.com/problems/search-insert-position/",
    "hint": "Search Insert Position: lower-bound thinking on where the value belongs"
   },
   {
    "n": 69,
    "t": "Sqrt(x)",
    "s": "sqrtx",
    "d": "Easy",
    "url": "https://leetcode.com/problems/sqrtx/",
    "hint": "Sqrt(x): binary search on the answer value"
   },
   {
    "n": 162,
    "t": "Find Peak Element",
    "s": "find-peak-element",
    "d": "Medium",
    "url": "https://leetcode.com/problems/find-peak-element/",
    "hint": "Find Peak Element: binary search on the slope direction"
   }
  ]
 },
 "lower-upper-bounds": {
  "problems": [
   {
    "n": 278,
    "t": "First Bad Version",
    "s": "first-bad-version",
    "d": "Easy",
    "url": "https://leetcode.com/problems/first-bad-version/",
    "hint": "First Bad Version: first True in a monotone predicate"
   },
   {
    "n": 1539,
    "t": "Kth Missing Positive Number",
    "s": "kth-missing-positive-number",
    "d": "Easy",
    "url": "https://leetcode.com/problems/kth-missing-positive-number/",
    "hint": "Kth Missing Positive Number: binary search on how many numbers are present"
   },
   {
    "n": 2300,
    "t": "Successful Pairs of Spells and Potions",
    "s": "successful-pairs-of-spells-and-potions",
    "d": "Medium",
    "url": "https://leetcode.com/problems/successful-pairs-of-spells-and-potions/",
    "hint": "Successful Pairs of Spells and Potions: upper bound for each spell"
   }
  ]
 },
 "first-last-occurrence": {
  "problems": [
   {
    "n": 275,
    "t": "H-Index II",
    "s": "h-index-ii",
    "d": "Medium",
    "url": "https://leetcode.com/problems/h-index-ii/",
    "hint": "H-Index II: binary boundary on sorted citation counts"
   },
   {
    "n": 34,
    "t": "Find First and Last Position of Element in Sorted Array",
    "s": "find-first-and-last-position-of-element-in-sorted-array",
    "d": "Medium",
    "url": "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/",
    "hint": "Find First and Last Position: two bound searches, left and right"
   },
   {
    "n": 540,
    "t": "Single Element in a Sorted Array",
    "s": "single-element-in-a-sorted-array",
    "d": "Medium",
    "url": "https://leetcode.com/problems/single-element-in-a-sorted-array/",
    "hint": "Single Element in Sorted Array: binary search using even/odd index pairs"
   }
  ]
 },
 "rotated-array-search": {
  "problems": [
   {
    "n": 33,
    "t": "Search in Rotated Sorted Array",
    "s": "search-in-rotated-sorted-array",
    "d": "Medium",
    "url": "https://leetcode.com/problems/search-in-rotated-sorted-array/",
    "hint": "Search in Rotated Sorted Array: one half is always fully sorted"
   },
   {
    "n": 153,
    "t": "Find Minimum in Rotated Sorted Array",
    "s": "find-minimum-in-rotated-sorted-array",
    "d": "Medium",
    "url": "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/",
    "hint": "Find Minimum in Rotated Sorted Array: compare midpoint with the right end"
   },
   {
    "n": 81,
    "t": "Search in Rotated Sorted Array II",
    "s": "search-in-rotated-sorted-array-ii",
    "d": "Medium",
    "url": "https://leetcode.com/problems/search-in-rotated-sorted-array-ii/",
    "hint": "Search II: duplicates blur the sorted-half test - shrink both ends"
   },
   {
    "n": 154,
    "t": "Find Minimum in Rotated Sorted Array II",
    "s": "find-minimum-in-rotated-sorted-array-ii",
    "d": "Hard",
    "url": "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array-ii/",
    "hint": "Find Minimum II: duplicates variant, careful when ends equal the middle"
   }
  ]
 },
 "binary-search-answer": {
  "problems": [
   {
    "n": 875,
    "t": "Koko Eating Bananas",
    "s": "koko-eating-bananas",
    "d": "Medium",
    "url": "https://leetcode.com/problems/koko-eating-bananas/",
    "hint": "Koko Eating Bananas: feasibility check inside binary search"
   },
   {
    "n": 1011,
    "t": "Capacity To Ship Packages Within D Days",
    "s": "capacity-to-ship-packages-within-d-days",
    "d": "Medium",
    "url": "https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/",
    "hint": "Capacity To Ship Packages Within D Days: binary search the capacity"
   },
   {
    "n": 1482,
    "t": "Minimum Number of Days to Make m Bouquets",
    "s": "minimum-number-of-days-to-make-m-bouquets",
    "d": "Medium",
    "url": "https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/",
    "hint": "Minimum Number of Days to Make m Bouquets: binary search the days"
   },
   {
    "n": 1552,
    "t": "Magnetic Force Between Two Balls",
    "s": "magnetic-force-between-two-balls",
    "d": "Medium",
    "url": "https://leetcode.com/problems/magnetic-force-between-two-balls/",
    "hint": "Magnetic Force Between Two Balls: maximize the minimum gap"
   },
   {
    "n": 410,
    "t": "Split Array Largest Sum",
    "s": "split-array-largest-sum",
    "d": "Hard",
    "url": "https://leetcode.com/problems/split-array-largest-sum/",
    "hint": "Split Array Largest Sum: smallest possible largest piece sum"
   }
  ]
 },
 "bubble-sort": {
  "problems": [
   {
    "n": 922,
    "t": "Sort Array By Parity II",
    "s": "sort-array-by-parity-ii",
    "d": "Easy",
    "url": "https://leetcode.com/problems/sort-array-by-parity-ii/",
    "hint": "Sort Array By Parity II: swap passes put evens and odds home"
   },
   {
    "n": 912,
    "t": "Sort an Array",
    "s": "sort-an-array",
    "d": "Medium",
    "url": "https://leetcode.com/problems/sort-an-array/",
    "hint": "Sort an Array - implement it with BUBBLE sort in this lesson"
   }
  ],
  "note": "Sorting lab: 912 is revisited in all four sort lessons - same problem, four algorithms, compare them. LeetCode has no 'implement bubble sort' problem."
 },
 "insertion-sort": {
  "problems": [
   {
    "n": 147,
    "t": "Insertion Sort List",
    "s": "insertion-sort-list",
    "d": "Medium",
    "url": "https://leetcode.com/problems/insertion-sort-list/",
    "hint": "Insertion Sort List: insert each node into the sorted part"
   },
   {
    "n": 912,
    "t": "Sort an Array",
    "s": "sort-an-array",
    "d": "Medium",
    "url": "https://leetcode.com/problems/sort-an-array/",
    "hint": "Sort an Array - implement it with INSERTION sort in this lesson"
   }
  ],
  "note": "Sorting lab - see the Bubble Sort note."
 },
 "merge-sort": {
  "problems": [
   {
    "n": 148,
    "t": "Sort List",
    "s": "sort-list",
    "d": "Medium",
    "url": "https://leetcode.com/problems/sort-list/",
    "hint": "Sort List: merge sort on a linked list (split with slow/fast pointers)"
   },
   {
    "n": 912,
    "t": "Sort an Array",
    "s": "sort-an-array",
    "d": "Medium",
    "url": "https://leetcode.com/problems/sort-an-array/",
    "hint": "Sort an Array - implement it with MERGE sort in this lesson"
   }
  ],
  "note": "Sorting lab - see the Bubble Sort note."
 },
 "quick-sort": {
  "problems": [
   {
    "n": 75,
    "t": "Sort Colors",
    "s": "sort-colors",
    "d": "Medium",
    "url": "https://leetcode.com/problems/sort-colors/",
    "hint": "Sort Colors: Dutch-flag partition - quicksort's partitioning idea"
   },
   {
    "n": 912,
    "t": "Sort an Array",
    "s": "sort-an-array",
    "d": "Medium",
    "url": "https://leetcode.com/problems/sort-an-array/",
    "hint": "Sort an Array - implement it with QUICK sort in this lesson"
   }
  ],
  "note": "Sorting lab - see the Bubble Sort note."
 },
 "merge-intervals": {
  "problems": [
   {
    "n": 56,
    "t": "Merge Intervals",
    "s": "merge-intervals",
    "d": "Medium",
    "url": "https://leetcode.com/problems/merge-intervals/",
    "hint": "Merge Intervals: sort by start, extend the last or push new"
   },
   {
    "n": 57,
    "t": "Insert Interval",
    "s": "insert-interval",
    "d": "Medium",
    "url": "https://leetcode.com/problems/insert-interval/",
    "hint": "Insert Interval: merge one new interval into a sorted list"
   },
   {
    "n": 986,
    "t": "Interval List Intersections",
    "s": "interval-list-intersections",
    "d": "Medium",
    "url": "https://leetcode.com/problems/interval-list-intersections/",
    "hint": "Interval List Intersections: two pointers over two sorted lists"
   },
   {
    "n": 1288,
    "t": "Remove Covered Intervals",
    "s": "remove-covered-intervals",
    "d": "Medium",
    "url": "https://leetcode.com/problems/remove-covered-intervals/",
    "hint": "Remove Covered Intervals: sort by start, track the farthest end"
   }
  ]
 },
 "meeting-rooms": {
  "problems": [
   {
    "n": 435,
    "t": "Non-overlapping Intervals",
    "s": "non-overlapping-intervals",
    "d": "Medium",
    "url": "https://leetcode.com/problems/non-overlapping-intervals/",
    "hint": "Non-Overlapping Intervals: greedy by earliest finishing time"
   },
   {
    "n": 646,
    "t": "Maximum Length of Pair Chain",
    "s": "maximum-length-of-pair-chain",
    "d": "Medium",
    "url": "https://leetcode.com/problems/maximum-length-of-pair-chain/",
    "hint": "Maximum Length of Pair Chain: sort by end, chain greedily"
   },
   {
    "n": 1024,
    "t": "Video Stitching",
    "s": "video-stitching",
    "d": "Medium",
    "url": "https://leetcode.com/problems/video-stitching/",
    "hint": "Video Stitching: greedy covering, always reach farthest"
   }
  ],
  "note": "The classic Meeting Rooms I/II problems are premium-only on LeetCode - replaced with free equivalents of the same skill."
 },
 "backtracking-basics": {
  "problems": [
   {
    "n": 1863,
    "t": "Sum of All Subset XOR Totals",
    "s": "sum-of-all-subset-xor-totals",
    "d": "Easy",
    "url": "https://leetcode.com/problems/sum-of-all-subset-xor-totals/",
    "hint": "Sum of All Subset XOR Totals: easiest subset-enumeration warm-up"
   },
   {
    "n": 17,
    "t": "Letter Combinations of a Phone Number",
    "s": "letter-combinations-of-a-phone-number",
    "d": "Medium",
    "url": "https://leetcode.com/problems/letter-combinations-of-a-phone-number/",
    "hint": "Letter Combinations of a Phone Number: choose one letter per digit, backtrack"
   },
   {
    "n": 131,
    "t": "Palindrome Partitioning",
    "s": "palindrome-partitioning",
    "d": "Medium",
    "url": "https://leetcode.com/problems/palindrome-partitioning/",
    "hint": "Palindrome Partitioning: choose cut points, backtrack, check palindrome"
   }
  ]
 },
 "subsets": {
  "problems": [
   {
    "n": 78,
    "t": "Subsets",
    "s": "subsets",
    "d": "Medium",
    "url": "https://leetcode.com/problems/subsets/",
    "hint": "Subsets: include/exclude choice at every element"
   },
   {
    "n": 90,
    "t": "Subsets II",
    "s": "subsets-ii",
    "d": "Medium",
    "url": "https://leetcode.com/problems/subsets-ii/",
    "hint": "Subsets II: duplicates - skip repeated picks at the same level"
   },
   {
    "n": 784,
    "t": "Letter Case Permutation",
    "s": "letter-case-permutation",
    "d": "Medium",
    "url": "https://leetcode.com/problems/letter-case-permutation/",
    "hint": "Letter Case Permutations: subset-style choices for every letter"
   }
  ]
 },
 "permutations": {
  "problems": [
   {
    "n": 46,
    "t": "Permutations",
    "s": "permutations",
    "d": "Medium",
    "url": "https://leetcode.com/problems/permutations/",
    "hint": "Permutations: pick, recurse on the rest, unpick"
   },
   {
    "n": 47,
    "t": "Permutations II",
    "s": "permutations-ii",
    "d": "Medium",
    "url": "https://leetcode.com/problems/permutations-ii/",
    "hint": "Permutations II: duplicates - skip used twins at the same level"
   },
   {
    "n": 60,
    "t": "Permutation Sequence",
    "s": "permutation-sequence",
    "d": "Hard",
    "url": "https://leetcode.com/problems/permutation-sequence/",
    "hint": "Permutation Sequence (Hard stretch): k-th permutation by counting blocks"
   }
  ]
 },
 "combinations": {
  "problems": [
   {
    "n": 77,
    "t": "Combinations",
    "s": "combinations",
    "d": "Medium",
    "url": "https://leetcode.com/problems/combinations/",
    "hint": "Combinations: choose k from n in order"
   },
   {
    "n": 216,
    "t": "Combination Sum III",
    "s": "combination-sum-iii",
    "d": "Medium",
    "url": "https://leetcode.com/problems/combination-sum-iii/",
    "hint": "Combination Sum III: choose k numbers that add to the target"
   }
  ],
  "note": "Focused pair: combinations questions cluster around 77 and its sum-target cousins."
 },
 "combination-sum": {
  "problems": [
   {
    "n": 39,
    "t": "Combination Sum",
    "s": "combination-sum",
    "d": "Medium",
    "url": "https://leetcode.com/problems/combination-sum/",
    "hint": "Combination Sum: candidates reusable, build to the target sum"
   },
   {
    "n": 40,
    "t": "Combination Sum II",
    "s": "combination-sum-ii",
    "d": "Medium",
    "url": "https://leetcode.com/problems/combination-sum-ii/",
    "hint": "Combination Sum II: each candidate once, no duplicate combinations"
   },
   {
    "n": 377,
    "t": "Combination Sum IV",
    "s": "combination-sum-iv",
    "d": "Medium",
    "url": "https://leetcode.com/problems/combination-sum-iv/",
    "hint": "Combination Sum IV: counting ordered combinations (DP turns this on)"
   }
  ]
 },
 "word-search": {
  "problems": [
   {
    "n": 733,
    "t": "Flood Fill",
    "s": "flood-fill",
    "d": "Easy",
    "url": "https://leetcode.com/problems/flood-fill/",
    "hint": "Flood Fill: grid exploration warm-up before backtracking"
   },
   {
    "n": 79,
    "t": "Word Search",
    "s": "word-search",
    "d": "Medium",
    "url": "https://leetcode.com/problems/word-search/",
    "hint": "Word Search: DFS on the grid with backtracking"
   },
   {
    "n": 212,
    "t": "Word Search II",
    "s": "word-search-ii",
    "d": "Hard",
    "url": "https://leetcode.com/problems/word-search-ii/",
    "hint": "Word Search II (Hard stretch): add a trie so the dictionary search stays fast"
   }
  ]
 },
 "singly-linked-list": {
  "problems": [
   {
    "n": 203,
    "t": "Remove Linked List Elements",
    "s": "remove-linked-list-elements",
    "d": "Easy",
    "url": "https://leetcode.com/problems/remove-linked-list-elements/",
    "hint": "Remove Linked List Elements: traversal with prev-pointer deletes"
   },
   {
    "n": 707,
    "t": "Design Linked List",
    "s": "design-linked-list",
    "d": "Medium",
    "url": "https://leetcode.com/problems/design-linked-list/",
    "hint": "Design Linked List: implement get/add/delete operations literally"
   }
  ]
 },
 "doubly-linked-list": {
  "problems": [
   {
    "n": 138,
    "t": "Copy List with Random Pointer",
    "s": "copy-list-with-random-pointer",
    "d": "Medium",
    "url": "https://leetcode.com/problems/copy-list-with-random-pointer/",
    "hint": "Copy List with Random Pointer: next + random pointers, deep copy"
   },
   {
    "n": 460,
    "t": "LFU Cache",
    "s": "lfu-cache",
    "d": "Hard",
    "url": "https://leetcode.com/problems/lfu-cache/",
    "hint": "LFU Cache (Hard stretch preview): doubly linked lists inside a cache - revisit after Heaps/Hashing"
   }
  ],
  "note": "Doubly lists mostly appear inside cache designs; 138 is the pointer-manipulation core, 460 is the famous application."
 },
 "list-reverse": {
  "problems": [
   {
    "n": 206,
    "t": "Reverse Linked List",
    "s": "reverse-linked-list",
    "d": "Easy",
    "url": "https://leetcode.com/problems/reverse-linked-list/",
    "hint": "Reverse Linked List: iterative prev/current, then recursive version"
   },
   {
    "n": 92,
    "t": "Reverse Linked List II",
    "s": "reverse-linked-list-ii",
    "d": "Medium",
    "url": "https://leetcode.com/problems/reverse-linked-list-ii/",
    "hint": "Reverse Linked List II: reverse one segment in place"
   },
   {
    "n": 24,
    "t": "Swap Nodes in Pairs",
    "s": "swap-nodes-in-pairs",
    "d": "Medium",
    "url": "https://leetcode.com/problems/swap-nodes-in-pairs/",
    "hint": "Swap Nodes in Pairs: reverse in chunks of two"
   },
   {
    "n": 25,
    "t": "Reverse Nodes in k-Group",
    "s": "reverse-nodes-in-k-group",
    "d": "Hard",
    "url": "https://leetcode.com/problems/reverse-nodes-in-k-group/",
    "hint": "Reverse Nodes in k-Group (Hard flagship): reverse chunk by chunk"
   }
  ]
 },
 "list-middle": {
  "problems": [
   {
    "n": 876,
    "t": "Middle of the Linked List",
    "s": "middle-of-the-linked-list",
    "d": "Easy",
    "url": "https://leetcode.com/problems/middle-of-the-linked-list/",
    "hint": "Middle of the Linked List: slow/fast pointers"
   },
   {
    "n": 2095,
    "t": "Delete the Middle Node of a Linked List",
    "s": "delete-the-middle-node-of-a-linked-list",
    "d": "Medium",
    "url": "https://leetcode.com/problems/delete-the-middle-node-of-a-linked-list/",
    "hint": "Delete the Middle Node: find middle, then splice it out"
   },
   {
    "n": 143,
    "t": "Reorder List",
    "s": "reorder-list",
    "d": "Medium",
    "url": "https://leetcode.com/problems/reorder-list/",
    "hint": "Reorder List: middle + reverse second half + merge (combined patterns)"
   }
  ]
 },
 "cycle-detection": {
  "problems": [
   {
    "n": 141,
    "t": "Linked List Cycle",
    "s": "linked-list-cycle",
    "d": "Easy",
    "url": "https://leetcode.com/problems/linked-list-cycle/",
    "hint": "Linked List Cycle: Floyd tortoise and hare"
   },
   {
    "n": 142,
    "t": "Linked List Cycle II",
    "s": "linked-list-cycle-ii",
    "d": "Medium",
    "url": "https://leetcode.com/problems/linked-list-cycle-ii/",
    "hint": "Linked List Cycle II: after the meeting point, find the cycle start"
   },
   {
    "n": 287,
    "t": "Find the Duplicate Number",
    "s": "find-the-duplicate-number",
    "d": "Medium",
    "url": "https://leetcode.com/problems/find-the-duplicate-number/",
    "hint": "Find the Duplicate Number: Floyd's trick on an implicit array cycle"
   }
  ]
 },
 "merge-sorted-lists": {
  "problems": [
   {
    "n": 21,
    "t": "Merge Two Sorted Lists",
    "s": "merge-two-sorted-lists",
    "d": "Easy",
    "url": "https://leetcode.com/problems/merge-two-sorted-lists/",
    "hint": "Merge Two Sorted Lists: two-pointer merge of nodes"
   },
   {
    "n": 328,
    "t": "Odd Even Linked List",
    "s": "odd-even-linked-list",
    "d": "Medium",
    "url": "https://leetcode.com/problems/odd-even-linked-list/",
    "hint": "Odd Even Linked List: rewire into odd group then even group"
   },
   {
    "n": 86,
    "t": "Partition List",
    "s": "partition-list",
    "d": "Medium",
    "url": "https://leetcode.com/problems/partition-list/",
    "hint": "Partition List: stable partition around a pivot value"
   }
  ]
 },
 "longest-substring": {
  "problems": [
   {
    "n": 3,
    "t": "Longest Substring Without Repeating Characters",
    "s": "longest-substring-without-repeating-characters",
    "d": "Medium",
    "url": "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
    "hint": "Longest Substring Without Repeating Characters: window + last-seen positions"
   },
   {
    "n": 395,
    "t": "Longest Substring with At Least K Repeating Characters",
    "s": "longest-substring-with-at-least-k-repeating-characters",
    "d": "Medium",
    "url": "https://leetcode.com/problems/longest-substring-with-at-least-k-repeating-characters/",
    "hint": "Longest Substring with At Least K Repeating Characters: count-based window / divide and conquer"
   }
  ]
 },
 "subarray-sum-k": {
  "problems": [
   {
    "n": 930,
    "t": "Binary Subarrays With Sum",
    "s": "binary-subarrays-with-sum",
    "d": "Medium",
    "url": "https://leetcode.com/problems/binary-subarrays-with-sum/",
    "hint": "Binary Subarrays With Sum: count subarrays summing to k (0/1 only)"
   },
   {
    "n": 560,
    "t": "Subarray Sum Equals K",
    "s": "subarray-sum-equals-k",
    "d": "Medium",
    "url": "https://leetcode.com/problems/subarray-sum-equals-k/",
    "hint": "Subarray Sum Equals K: prefix sums + hash map counting, negatives allowed"
   },
   {
    "n": 437,
    "t": "Path Sum III",
    "s": "path-sum-iii",
    "d": "Medium",
    "url": "https://leetcode.com/problems/path-sum-iii/",
    "hint": "Path Sum III: prefix sums travelling down tree paths (stretch after Trees unit)"
   }
  ]
 },
 "prefix-sum-map": {
  "problems": [
   {
    "n": 523,
    "t": "Continuous Subarray Sum",
    "s": "continuous-subarray-sum",
    "d": "Medium",
    "url": "https://leetcode.com/problems/continuous-subarray-sum/",
    "hint": "Continuous Subarray Sum: prefix remainders repeat at distance >= 2"
   },
   {
    "n": 974,
    "t": "Subarray Sums Divisible by K",
    "s": "subarray-sums-divisible-by-k",
    "d": "Medium",
    "url": "https://leetcode.com/problems/subarray-sums-divisible-by-k/",
    "hint": "Subarrays Divisible by K: equal remainders make the difference divisible"
   },
   {
    "n": 1442,
    "t": "Count Triplets That Can Form Two Arrays of Equal XOR",
    "s": "count-triplets-that-can-form-two-arrays-of-equal-xor",
    "d": "Medium",
    "url": "https://leetcode.com/problems/count-triplets-that-can-form-two-arrays-of-equal-xor/",
    "hint": "Count Triplets with XOR equal (advanced): prefix XOR counts extend the same idea"
   }
  ]
 },
 "stack-operations": {
  "problems": [
   {
    "n": 225,
    "t": "Implement Stack using Queues",
    "s": "implement-stack-using-queues",
    "d": "Easy",
    "url": "https://leetcode.com/problems/implement-stack-using-queues/",
    "hint": "Implement Stack using Queues: rotate to pop from the front vs back"
   },
   {
    "n": 232,
    "t": "Implement Queue using Stacks",
    "s": "implement-queue-using-stacks",
    "d": "Easy",
    "url": "https://leetcode.com/problems/implement-queue-using-stacks/",
    "hint": "Implement Queue using Stacks: two stacks, each element moves twice"
   },
   {
    "n": 155,
    "t": "Min Stack",
    "s": "min-stack",
    "d": "Medium",
    "url": "https://leetcode.com/problems/min-stack/",
    "hint": "Min Stack: side stack that remembers the minimum"
   },
   {
    "n": 1381,
    "t": "Design a Stack With Increment Operation",
    "s": "design-a-stack-with-increment-operation",
    "d": "Medium",
    "url": "https://leetcode.com/problems/design-a-stack-with-increment-operation/",
    "hint": "Design a Stack With Increment Operation: lazy increments stack"
   }
  ]
 },
 "balanced-parentheses": {
  "problems": [
   {
    "n": 20,
    "t": "Valid Parentheses",
    "s": "valid-parentheses",
    "d": "Easy",
    "url": "https://leetcode.com/problems/valid-parentheses/",
    "hint": "Valid Parentheses: stack matching open/close pairs"
   },
   {
    "n": 921,
    "t": "Minimum Add to Make Parentheses Valid",
    "s": "minimum-add-to-make-parentheses-valid",
    "d": "Medium",
    "url": "https://leetcode.com/problems/minimum-add-to-make-parentheses-valid/",
    "hint": "Minimum Additions to Make Parentheses Valid: count unmatched"
   },
   {
    "n": 1249,
    "t": "Minimum Remove to Make Valid Parentheses",
    "s": "minimum-remove-to-make-valid-parentheses",
    "d": "Medium",
    "url": "https://leetcode.com/problems/minimum-remove-to-make-valid-parentheses/",
    "hint": "Minimum Remove to Make Valid Parentheses: keep correctly matched pairs"
   },
   {
    "n": 32,
    "t": "Longest Valid Parentheses",
    "s": "longest-valid-parentheses",
    "d": "Hard",
    "url": "https://leetcode.com/problems/longest-valid-parentheses/",
    "hint": "Longest Valid Parentheses (Hard flagship): stack or DP for unmatched markers"
   }
  ]
 },
 "monotonic-stack": {
  "problems": [
   {
    "n": 739,
    "t": "Daily Temperatures",
    "s": "daily-temperatures",
    "d": "Medium",
    "url": "https://leetcode.com/problems/daily-temperatures/",
    "hint": "Daily Temperatures: decreasing stack waits for a warmer day"
   },
   {
    "n": 901,
    "t": "Online Stock Span",
    "s": "online-stock-span",
    "d": "Medium",
    "url": "https://leetcode.com/problems/online-stock-span/",
    "hint": "Online Stock Span: stock span from previous greater element"
   }
  ]
 },
 "next-greater-element": {
  "problems": [
   {
    "n": 496,
    "t": "Next Greater Element I",
    "s": "next-greater-element-i",
    "d": "Easy",
    "url": "https://leetcode.com/problems/next-greater-element-i/",
    "hint": "Next Greater Element I: monotonic stack over the smaller array"
   },
   {
    "n": 503,
    "t": "Next Greater Element II",
    "s": "next-greater-element-ii",
    "d": "Medium",
    "url": "https://leetcode.com/problems/next-greater-element-ii/",
    "hint": "Next Greater Element II: circular array - traverse the array twice"
   }
  ]
 },
 "queue-operations": {
  "problems": [
   {
    "n": 622,
    "t": "Design Circular Queue",
    "s": "design-circular-queue",
    "d": "Medium",
    "url": "https://leetcode.com/problems/design-circular-queue/",
    "hint": "Design Circular Queue: fixed-array queue with head/tail wrap-around"
   }
  ],
  "note": "Queues earn their keep inside BFS, level order, and sliding windows - those lessons carry the queue applications (933 is in Amortized Analysis, 703 in Min Heap)."
 },
 "deque-operations": {
  "problems": [
   {
    "n": 641,
    "t": "Design Circular Deque",
    "s": "design-circular-deque",
    "d": "Medium",
    "url": "https://leetcode.com/problems/design-circular-deque/",
    "hint": "Design Circular Deque: double-ended queue operations on an array"
   }
  ],
  "note": "The deque's famous application is the next lesson (sliding window maximum) - this one is the mechanics."
 },
 "sliding-window-max": {
  "problems": [
   {
    "n": 1438,
    "t": "Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit",
    "s": "longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit",
    "d": "Medium",
    "url": "https://leetcode.com/problems/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/",
    "hint": "Longest Continuous Subarray With Absolute Diff <= Limit: deques for min and max"
   },
   {
    "n": 239,
    "t": "Sliding Window Maximum",
    "s": "sliding-window-maximum",
    "d": "Hard",
    "url": "https://leetcode.com/problems/sliding-window-maximum/",
    "hint": "Sliding Window Maximum (Hard flagship): monotonic deque keeps candidates in order"
   }
  ]
 },
 "binary-tree-traversals": {
  "problems": [
   {
    "n": 94,
    "t": "Binary Tree Inorder Traversal",
    "s": "binary-tree-inorder-traversal",
    "d": "Easy",
    "url": "https://leetcode.com/problems/binary-tree-inorder-traversal/",
    "hint": "Binary Tree Inorder Traversal: left, node, right"
   },
   {
    "n": 144,
    "t": "Binary Tree Preorder Traversal",
    "s": "binary-tree-preorder-traversal",
    "d": "Easy",
    "url": "https://leetcode.com/problems/binary-tree-preorder-traversal/",
    "hint": "Binary Tree Preorder Traversal: node, left, right"
   },
   {
    "n": 145,
    "t": "Binary Tree Postorder Traversal",
    "s": "binary-tree-postorder-traversal",
    "d": "Easy",
    "url": "https://leetcode.com/problems/binary-tree-postorder-traversal/",
    "hint": "Binary Tree Postorder Traversal: left, right, node"
   },
   {
    "n": 589,
    "t": "N-ary Tree Preorder Traversal",
    "s": "n-ary-tree-preorder-traversal",
    "d": "Easy",
    "url": "https://leetcode.com/problems/n-ary-tree-preorder-traversal/",
    "hint": "N-ary Tree Preorder Traversal: same walk, more children"
   }
  ]
 },
 "level-order": {
  "problems": [
   {
    "n": 637,
    "t": "Average of Levels in Binary Tree",
    "s": "average-of-levels-in-binary-tree",
    "d": "Easy",
    "url": "https://leetcode.com/problems/average-of-levels-in-binary-tree/",
    "hint": "Average of Levels in Binary Tree: BFS level by level"
   },
   {
    "n": 102,
    "t": "Binary Tree Level Order Traversal",
    "s": "binary-tree-level-order-traversal",
    "d": "Medium",
    "url": "https://leetcode.com/problems/binary-tree-level-order-traversal/",
    "hint": "Binary Tree Level Order Traversal: queue-based BFS layers"
   },
   {
    "n": 103,
    "t": "Binary Tree Zigzag Level Order Traversal",
    "s": "binary-tree-zigzag-level-order-traversal",
    "d": "Medium",
    "url": "https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/",
    "hint": "Binary Tree Zigzag Level Order Traversal: direction flips per level"
   },
   {
    "n": 107,
    "t": "Binary Tree Level Order Traversal II",
    "s": "binary-tree-level-order-traversal-ii",
    "d": "Medium",
    "url": "https://leetcode.com/problems/binary-tree-level-order-traversal-ii/",
    "hint": "Binary Tree Level Order Traversal II: collect levels, then reverse"
   }
  ]
 },
 "tree-height-diameter": {
  "problems": [
   {
    "n": 111,
    "t": "Minimum Depth of Binary Tree",
    "s": "minimum-depth-of-binary-tree",
    "d": "Easy",
    "url": "https://leetcode.com/problems/minimum-depth-of-binary-tree/",
    "hint": "Minimum Depth of Binary Tree: first leaf found in BFS/DFS"
   },
   {
    "n": 104,
    "t": "Maximum Depth of Binary Tree",
    "s": "maximum-depth-of-binary-tree",
    "d": "Easy",
    "url": "https://leetcode.com/problems/maximum-depth-of-binary-tree/",
    "hint": "Maximum Depth of Binary Tree: height by recursion"
   },
   {
    "n": 543,
    "t": "Diameter of Binary Tree",
    "s": "diameter-of-binary-tree",
    "d": "Easy",
    "url": "https://leetcode.com/problems/diameter-of-binary-tree/",
    "hint": "Diameter of Binary Tree: two child heights added at each node"
   },
   {
    "n": 124,
    "t": "Binary Tree Maximum Path Sum",
    "s": "binary-tree-maximum-path-sum",
    "d": "Hard",
    "url": "https://leetcode.com/problems/binary-tree-maximum-path-sum/",
    "hint": "Binary Tree Maximum Path Sum (Hard stretch): return best downward path, track best through-path"
   }
  ]
 },
 "tree-balance": {
  "problems": [
   {
    "n": 226,
    "t": "Invert Binary Tree",
    "s": "invert-binary-tree",
    "d": "Easy",
    "url": "https://leetcode.com/problems/invert-binary-tree/",
    "hint": "Invert Binary Tree: swap children recursively - the classic warm-up"
   },
   {
    "n": 110,
    "t": "Balanced Binary Tree",
    "s": "balanced-binary-tree",
    "d": "Easy",
    "url": "https://leetcode.com/problems/balanced-binary-tree/",
    "hint": "Balanced Binary Tree: heights differ by at most 1 everywhere"
   },
   {
    "n": 572,
    "t": "Subtree of Another Tree",
    "s": "subtree-of-another-tree",
    "d": "Easy",
    "url": "https://leetcode.com/problems/subtree-of-another-tree/",
    "hint": "Subtree of Another Tree: match trees at every node"
   }
  ]
 },
 "lca": {
  "problems": [
   {
    "n": 235,
    "t": "Lowest Common Ancestor of a Binary Search Tree",
    "s": "lowest-common-ancestor-of-a-binary-search-tree",
    "d": "Medium",
    "url": "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/",
    "hint": "Lowest Common Ancestor of a BST: use BST ordering to stop early"
   },
   {
    "n": 236,
    "t": "Lowest Common Ancestor of a Binary Tree",
    "s": "lowest-common-ancestor-of-a-binary-tree",
    "d": "Medium",
    "url": "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/",
    "hint": "Lowest Common Ancestor of a Binary Tree: both-sides-found recursion"
   },
   {
    "n": 1123,
    "t": "Lowest Common Ancestor of Deepest Leaves",
    "s": "lowest-common-ancestor-of-deepest-leaves",
    "d": "Medium",
    "url": "https://leetcode.com/problems/lowest-common-ancestor-of-deepest-leaves/",
    "hint": "Lowest Common Ancestor of Deepest Leaves: LCA applied to the deepest level"
   }
  ]
 },
 "bst-search-insert": {
  "problems": [
   {
    "n": 700,
    "t": "Search in a Binary Search Tree",
    "s": "search-in-a-binary-search-tree",
    "d": "Easy",
    "url": "https://leetcode.com/problems/search-in-a-binary-search-tree/",
    "hint": "Search in a Binary Search Tree: walk left or right by value"
   },
   {
    "n": 501,
    "t": "Find Mode in Binary Search Tree",
    "s": "find-mode-in-binary-search-tree",
    "d": "Easy",
    "url": "https://leetcode.com/problems/find-mode-in-binary-search-tree/",
    "hint": "Find Mode in BST: inorder walk counting equal neighbours"
   },
   {
    "n": 701,
    "t": "Insert into a Binary Search Tree",
    "s": "insert-into-a-binary-search-tree",
    "d": "Medium",
    "url": "https://leetcode.com/problems/insert-into-a-binary-search-tree/",
    "hint": "Insert into a Binary Search Tree: descend to the empty spot"
   }
  ]
 },
 "bst-validate": {
  "problems": [
   {
    "n": 98,
    "t": "Validate Binary Search Tree",
    "s": "validate-binary-search-tree",
    "d": "Medium",
    "url": "https://leetcode.com/problems/validate-binary-search-tree/",
    "hint": "Validate Binary Search Tree: carry the allowed (min, max) range"
   },
   {
    "n": 173,
    "t": "Binary Search Tree Iterator",
    "s": "binary-search-tree-iterator",
    "d": "Medium",
    "url": "https://leetcode.com/problems/binary-search-tree-iterator/",
    "hint": "Binary Search Tree Iterator: controlled inorder traversal"
   },
   {
    "n": 538,
    "t": "Convert BST to Greater Tree",
    "s": "convert-bst-to-greater-tree",
    "d": "Medium",
    "url": "https://leetcode.com/problems/convert-bst-to-greater-tree/",
    "hint": "Convert BST to Greater Tree: reverse inorder accumulation"
   }
  ]
 },
 "bst-kth-smallest": {
  "problems": [
   {
    "n": 230,
    "t": "Kth Smallest Element in a BST",
    "s": "kth-smallest-element-in-a-bst",
    "d": "Medium",
    "url": "https://leetcode.com/problems/kth-smallest-element-in-a-bst/",
    "hint": "Kth Smallest Element in a BST: inorder walk with a counter, stop at k"
   }
  ],
  "note": "One flagship problem - every kth-in-order technique in interviews flows through it."
 },
 "min-heap": {
  "problems": [
   {
    "n": 703,
    "t": "Kth Largest Element in a Stream",
    "s": "kth-largest-element-in-a-stream",
    "d": "Easy",
    "url": "https://leetcode.com/problems/kth-largest-element-in-a-stream/",
    "hint": "Kth Largest Element in a Stream: min-heap keeps the current top-k"
   },
   {
    "n": 621,
    "t": "Task Scheduler",
    "s": "task-scheduler",
    "d": "Medium",
    "url": "https://leetcode.com/problems/task-scheduler/",
    "hint": "Task Scheduler: priority queue always picks the most frequent remaining task"
   }
  ]
 },
 "max-heap": {
  "problems": [
   {
    "n": 1046,
    "t": "Last Stone Weight",
    "s": "last-stone-weight",
    "d": "Easy",
    "url": "https://leetcode.com/problems/last-stone-weight/",
    "hint": "Last Stone Weight: max-heap smashes the two heaviest stones"
   }
  ],
  "note": "Max-heaps do their famous work as the lower half of the median structure in PriorityQueue Usage (next lessons)."
 },
 "heap-operations": {
  "problems": [
   {
    "n": 973,
    "t": "K Closest Points to Origin",
    "s": "k-closest-points-to-origin",
    "d": "Medium",
    "url": "https://leetcode.com/problems/k-closest-points-to-origin/",
    "hint": "K Closest Points to Origin: heap selection - keep the k closest, discard the rest"
   }
  ],
  "note": "Heap mechanics lessons 63-68 form one cluster; each carries its flagship application."
 },
 "priority-queue": {
  "problems": [
   {
    "n": 373,
    "t": "Find K Pairs with Smallest Sums",
    "s": "find-k-pairs-with-smallest-sums",
    "d": "Medium",
    "url": "https://leetcode.com/problems/find-k-pairs-with-smallest-sums/",
    "hint": "Find K Pairs with Smallest Sums: priority queue advances the best pairs"
   },
   {
    "n": 295,
    "t": "Find Median from Data Stream",
    "s": "find-median-from-data-stream",
    "d": "Hard",
    "url": "https://leetcode.com/problems/find-median-from-data-stream/",
    "hint": "Find Median from Data Stream (Hard flagship): two heaps keep the middle split"
   }
  ]
 },
 "kth-largest": {
  "problems": [
   {
    "n": 215,
    "t": "Kth Largest Element in an Array",
    "s": "kth-largest-element-in-an-array",
    "d": "Medium",
    "url": "https://leetcode.com/problems/kth-largest-element-in-an-array/",
    "hint": "Kth Largest Element in an Array: min-heap of size k - the heap selection classic"
   }
  ],
  "note": "Sibling selection problems live in Min Heap (703 stream version) and Heap Operations (973 top-k closest)."
 },
 "merge-sorted-lists-heap": {
  "problems": [
   {
    "n": 378,
    "t": "Kth Smallest Element in a Sorted Matrix",
    "s": "kth-smallest-element-in-a-sorted-matrix",
    "d": "Medium",
    "url": "https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/",
    "hint": "Kth Smallest Element in a Sorted Matrix: heap over row heads"
   },
   {
    "n": 23,
    "t": "Merge k Sorted Lists",
    "s": "merge-k-sorted-lists",
    "d": "Hard",
    "url": "https://leetcode.com/problems/merge-k-sorted-lists/",
    "hint": "Merge K Sorted Lists (Hard flagship): min-heap of list heads"
   }
  ]
 },
 "graph-representation": {
  "problems": [
   {
    "n": 1971,
    "t": "Find if Path Exists in Graph",
    "s": "find-if-path-exists-in-graph",
    "d": "Easy",
    "url": "https://leetcode.com/problems/find-if-path-exists-in-graph/",
    "hint": "Find if Path Exists in Graph: build adjacency list, then DFS/BFS"
   },
   {
    "n": 399,
    "t": "Evaluate Division",
    "s": "evaluate-division",
    "d": "Medium",
    "url": "https://leetcode.com/problems/evaluate-division/",
    "hint": "Evaluate Division: weighted graph of ratios, path product between variables"
   }
  ]
 },
 "bfs": {
  "problems": [
   {
    "n": 994,
    "t": "Rotting Oranges",
    "s": "rotting-oranges",
    "d": "Medium",
    "url": "https://leetcode.com/problems/rotting-oranges/",
    "hint": "Rotting Oranges: multi-source BFS, all rotten cells start together"
   },
   {
    "n": 127,
    "t": "Word Ladder",
    "s": "word-ladder",
    "d": "Hard",
    "url": "https://leetcode.com/problems/word-ladder/",
    "hint": "Word Ladder (Hard flagship): BFS levels = fewest transformations"
   }
  ]
 },
 "dfs": {
  "problems": [
   {
    "n": 797,
    "t": "All Paths From Source to Target",
    "s": "all-paths-from-source-to-target",
    "d": "Medium",
    "url": "https://leetcode.com/problems/all-paths-from-source-to-target/",
    "hint": "All Paths From Source to Target: DFS enumerates every path"
   },
   {
    "n": 332,
    "t": "Reconstruct Itinerary",
    "s": "reconstruct-itinerary",
    "d": "Hard",
    "url": "https://leetcode.com/problems/reconstruct-itinerary/",
    "hint": "Reconstruct Itinerary (Hard stretch): Hierholzer DFS uses edges once"
   }
  ]
 },
 "number-of-islands": {
  "problems": [
   {
    "n": 463,
    "t": "Island Perimeter",
    "s": "island-perimeter",
    "d": "Easy",
    "url": "https://leetcode.com/problems/island-perimeter/",
    "hint": "Island Perimeter: count edges facing water"
   },
   {
    "n": 200,
    "t": "Number of Islands",
    "s": "number-of-islands",
    "d": "Medium",
    "url": "https://leetcode.com/problems/number-of-islands/",
    "hint": "Number of Islands: flood-fill each island with DFS/BFS"
   },
   {
    "n": 695,
    "t": "Max Area of Island",
    "s": "max-area-of-island",
    "d": "Medium",
    "url": "https://leetcode.com/problems/max-area-of-island/",
    "hint": "Max Area of Island: flood fill that measures size"
   }
  ]
 },
 "connected-components": {
  "problems": [
   {
    "n": 547,
    "t": "Number of Provinces",
    "s": "number-of-provinces",
    "d": "Medium",
    "url": "https://leetcode.com/problems/number-of-provinces/",
    "hint": "Number of Provinces: count components with DFS or DSU"
   },
   {
    "n": 1319,
    "t": "Number of Operations to Make Network Connected",
    "s": "number-of-operations-to-make-network-connected",
    "d": "Medium",
    "url": "https://leetcode.com/problems/number-of-operations-to-make-network-connected/",
    "hint": "Number of Operations to Make Network Connected: DSU - extra cables must connect components"
   },
   {
    "n": 1559,
    "t": "Detect Cycles in 2D Grid",
    "s": "detect-cycles-in-2d-grid",
    "d": "Medium",
    "url": "https://leetcode.com/problems/detect-cycles-in-2d-grid/",
    "hint": "Detect Cycles in 2D Grid: grid components with cycle checking"
   }
  ]
 },
 "cycle-detection-graph": {
  "problems": [
   {
    "n": 785,
    "t": "Is Graph Bipartite?",
    "s": "is-graph-bipartite",
    "d": "Medium",
    "url": "https://leetcode.com/problems/is-graph-bipartite/",
    "hint": "Is Graph Bipartite: 2-colouring DFS finds conflicts"
   },
   {
    "n": 886,
    "t": "Possible Bipartition",
    "s": "possible-bipartition",
    "d": "Medium",
    "url": "https://leetcode.com/problems/possible-bipartition/",
    "hint": "Possible Bipartition: same 2-colouring on the dislike graph"
   }
  ]
 },
 "topological-sort": {
  "problems": [
   {
    "n": 210,
    "t": "Course Schedule II",
    "s": "course-schedule-ii",
    "d": "Medium",
    "url": "https://leetcode.com/problems/course-schedule-ii/",
    "hint": "Course Schedule II: topological order is the output itself"
   },
   {
    "n": 2392,
    "t": "Build a Matrix With Conditions",
    "s": "build-a-matrix-with-conditions",
    "d": "Hard",
    "url": "https://leetcode.com/problems/build-a-matrix-with-conditions/",
    "hint": "Build a Matrix With Conditions (Hard stretch): two topological sorts, rows and columns"
   }
  ]
 },
 "course-schedule": {
  "problems": [
   {
    "n": 207,
    "t": "Course Schedule",
    "s": "course-schedule",
    "d": "Medium",
    "url": "https://leetcode.com/problems/course-schedule/",
    "hint": "Course Schedule: cycle in the prerequisite graph = impossible"
   },
   {
    "n": 1857,
    "t": "Largest Color Value in a Directed Graph",
    "s": "largest-color-value-in-a-directed-graph",
    "d": "Hard",
    "url": "https://leetcode.com/problems/largest-color-value-in-a-directed-graph/",
    "hint": "Largest Color Value in a Directed Graph (Hard stretch): topological order + DP counts"
   }
  ]
 },
 "dijkstra": {
  "problems": [
   {
    "n": 743,
    "t": "Network Delay Time",
    "s": "network-delay-time",
    "d": "Medium",
    "url": "https://leetcode.com/problems/network-delay-time/",
    "hint": "Network Delay Time: Dijkstra with a priority queue"
   },
   {
    "n": 1514,
    "t": "Path with Maximum Probability",
    "s": "path-with-maximum-probability",
    "d": "Medium",
    "url": "https://leetcode.com/problems/path-with-maximum-probability/",
    "hint": "Path with Maximum Probability: Dijkstra variant maximizing probability"
   },
   {
    "n": 1631,
    "t": "Path With Minimum Effort",
    "s": "path-with-minimum-effort",
    "d": "Medium",
    "url": "https://leetcode.com/problems/path-with-minimum-effort/",
    "hint": "Path With Minimum Effort: Dijkstra / binary search on effort"
   }
  ]
 },
 "bellman-ford": {
  "problems": [
   {
    "n": 787,
    "t": "Cheapest Flights Within K Stops",
    "s": "cheapest-flights-within-k-stops",
    "d": "Medium",
    "url": "https://leetcode.com/problems/cheapest-flights-within-k-stops/",
    "hint": "Cheapest Flights Within K Stops: relax edges K+1 rounds (Bellman-Ford shape)"
   }
  ],
  "note": "LeetCode disguises Bellman-Ford as the K-stops flight problem; a direct 'negative cycle' problem is rarely asked."
 },
 "disjoint-sets": {
  "problems": [
   {
    "n": 684,
    "t": "Redundant Connection",
    "s": "redundant-connection",
    "d": "Medium",
    "url": "https://leetcode.com/problems/redundant-connection/",
    "hint": "Redundant Connection: DSU spot the edge that closes a cycle"
   },
   {
    "n": 721,
    "t": "Accounts Merge",
    "s": "accounts-merge",
    "d": "Medium",
    "url": "https://leetcode.com/problems/accounts-merge/",
    "hint": "Accounts Merge: DSU groups emails under one person"
   },
   {
    "n": 990,
    "t": "Satisfiability of Equality Equations",
    "s": "satisfiability-of-equality-equations",
    "d": "Medium",
    "url": "https://leetcode.com/problems/satisfiability-of-equality-equations/",
    "hint": "Satisfiability of Equality Equations: DSU for = and != relations"
   }
  ]
 },
 "mst": {
  "problems": [
   {
    "n": 1584,
    "t": "Min Cost to Connect All Points",
    "s": "min-cost-to-connect-all-points",
    "d": "Medium",
    "url": "https://leetcode.com/problems/min-cost-to-connect-all-points/",
    "hint": "Min Cost to Connect All Points: MST - try Kruskal+DSU and Prim+heap, compare"
   }
  ],
  "note": "Most MST-flavoured LeetCode problems are premium-only; 1584 is the free flagship - solve it both ways."
 },
 "greedy-choice": {
  "problems": [
   {
    "n": 455,
    "t": "Assign Cookies",
    "s": "assign-cookies",
    "d": "Easy",
    "url": "https://leetcode.com/problems/assign-cookies/",
    "hint": "Assign Cookies: sort both sides, greedily match smallest sufficient cookie"
   },
   {
    "n": 55,
    "t": "Jump Game",
    "s": "jump-game",
    "d": "Medium",
    "url": "https://leetcode.com/problems/jump-game/",
    "hint": "Jump Game: greedy furthest-reach covers the array"
   },
   {
    "n": 881,
    "t": "Boats to Save People",
    "s": "boats-to-save-people",
    "d": "Medium",
    "url": "https://leetcode.com/problems/boats-to-save-people/",
    "hint": "Boats to Save People: two pointers, heaviest pairs with lightest"
   }
  ]
 },
 "interval-scheduling": {
  "problems": [
   {
    "n": 1353,
    "t": "Maximum Number of Events That Can Be Attended",
    "s": "maximum-number-of-events-that-can-be-attended",
    "d": "Medium",
    "url": "https://leetcode.com/problems/maximum-number-of-events-that-can-be-attended/",
    "hint": "Maximum Number of Events That Can Be Attended: sort by end day, attend greedily"
   },
   {
    "n": 1235,
    "t": "Maximum Profit in Job Scheduling",
    "s": "maximum-profit-in-job-scheduling",
    "d": "Hard",
    "url": "https://leetcode.com/problems/maximum-profit-in-job-scheduling/",
    "hint": "Maximum Profit in Job Scheduling (Hard stretch): weighted intervals - DP + binary search, revisit after the DP unit"
   }
  ]
 },
 "dp-basics": {
  "problems": [
   {
    "n": 746,
    "t": "Min Cost Climbing Stairs",
    "s": "min-cost-climbing-stairs",
    "d": "Easy",
    "url": "https://leetcode.com/problems/min-cost-climbing-stairs/",
    "hint": "Min Cost Climbing Stairs: first DP entry - pay to step on each stair"
   },
   {
    "n": 1137,
    "t": "N-th Tribonacci Number",
    "s": "n-th-tribonacci-number",
    "d": "Easy",
    "url": "https://leetcode.com/problems/n-th-tribonacci-number/",
    "hint": "N-th Tribonacci Number: fibonacci-shaped DP warm-up"
   }
  ]
 },
 "memoization": {
  "problems": [
   {
    "n": 740,
    "t": "Delete and Earn",
    "s": "delete-and-earn",
    "d": "Medium",
    "url": "https://leetcode.com/problems/delete-and-earn/",
    "hint": "Delete and Earn: house-robber DP over value frequencies, memoised recursion"
   },
   {
    "n": 72,
    "t": "Edit Distance",
    "s": "edit-distance",
    "d": "Medium",
    "url": "https://leetcode.com/problems/edit-distance/",
    "hint": "Edit Distance (stretch): recursive subproblems + cache on string pairs"
   }
  ]
 },
 "tabulation": {
  "problems": [
   {
    "n": 5,
    "t": "Longest Palindromic Substring",
    "s": "longest-palindromic-substring",
    "d": "Medium",
    "url": "https://leetcode.com/problems/longest-palindromic-substring/",
    "hint": "Longest Palindromic Substring: bottom-up table by substring length"
   },
   {
    "n": 516,
    "t": "Longest Palindromic Subsequence",
    "s": "longest-palindromic-subsequence",
    "d": "Medium",
    "url": "https://leetcode.com/problems/longest-palindromic-subsequence/",
    "hint": "Longest Palindromic Subsequence: table DP shrinking from both ends"
   },
   {
    "n": 712,
    "t": "Minimum ASCII Delete Sum for Two Strings",
    "s": "minimum-ascii-delete-sum-for-two-strings",
    "d": "Medium",
    "url": "https://leetcode.com/problems/minimum-ascii-delete-sum-for-two-strings/",
    "hint": "Minimum ASCII Delete Sum for Two Strings: LCS-style table with costs"
   }
  ]
 },
 "space-optimization": {
  "problems": [
   {
    "n": 647,
    "t": "Palindromic Substrings",
    "s": "palindromic-substrings",
    "d": "Medium",
    "url": "https://leetcode.com/problems/palindromic-substrings/",
    "hint": "Palindromic Substrings: expand around centers - O(1) extra space vs the table"
   },
   {
    "n": 931,
    "t": "Minimum Falling Path Sum",
    "s": "minimum-falling-path-sum",
    "d": "Medium",
    "url": "https://leetcode.com/problems/minimum-falling-path-sum/",
    "hint": "Minimum Falling Path Sum: grid DP keeping only the previous row"
   }
  ],
  "note": "Watch for the same trick inside Climbing Stairs and House Robber - two rolling values instead of a table."
 },
 "climbing-stairs": {
  "problems": [
   {
    "n": 70,
    "t": "Climbing Stairs",
    "s": "climbing-stairs",
    "d": "Easy",
    "url": "https://leetcode.com/problems/climbing-stairs/",
    "hint": "Climbing Stairs: ways(n) = ways(n-1) + ways(n-2)"
   },
   {
    "n": 91,
    "t": "Decode Ways",
    "s": "decode-ways",
    "d": "Medium",
    "url": "https://leetcode.com/problems/decode-ways/",
    "hint": "Decode Ways: stairs with valid-step rules (1-9, 10-26)"
   }
  ]
 },
 "house-robber": {
  "problems": [
   {
    "n": 198,
    "t": "House Robber",
    "s": "house-robber",
    "d": "Medium",
    "url": "https://leetcode.com/problems/house-robber/",
    "hint": "House Robber: rob or skip, keep two rolling bests"
   },
   {
    "n": 213,
    "t": "House Robber II",
    "s": "house-robber-ii",
    "d": "Medium",
    "url": "https://leetcode.com/problems/house-robber-ii/",
    "hint": "House Robber II: circular street - solve twice, excluding first/last"
   }
  ]
 },
 "coin-change": {
  "problems": [
   {
    "n": 322,
    "t": "Coin Change",
    "s": "coin-change",
    "d": "Medium",
    "url": "https://leetcode.com/problems/coin-change/",
    "hint": "Coin Change: fewest coins for the amount, bottom-up"
   },
   {
    "n": 518,
    "t": "Coin Change II",
    "s": "coin-change-ii",
    "d": "Medium",
    "url": "https://leetcode.com/problems/coin-change-ii/",
    "hint": "Coin Change II: count combinations (order of coins does not matter)"
   },
   {
    "n": 279,
    "t": "Perfect Squares",
    "s": "perfect-squares",
    "d": "Medium",
    "url": "https://leetcode.com/problems/perfect-squares/",
    "hint": "Perfect Squares: coin change where coins are square numbers"
   }
  ]
 },
 "grid-dp": {
  "problems": [
   {
    "n": 62,
    "t": "Unique Paths",
    "s": "unique-paths",
    "d": "Medium",
    "url": "https://leetcode.com/problems/unique-paths/",
    "hint": "Unique Paths: cells = ways from top + left"
   },
   {
    "n": 63,
    "t": "Unique Paths II",
    "s": "unique-paths-ii",
    "d": "Medium",
    "url": "https://leetcode.com/problems/unique-paths-ii/",
    "hint": "Unique Paths II: blocked cells contribute zero"
   },
   {
    "n": 64,
    "t": "Minimum Path Sum",
    "s": "minimum-path-sum",
    "d": "Medium",
    "url": "https://leetcode.com/problems/minimum-path-sum/",
    "hint": "Minimum Path Sum: cheapest route down/right"
   },
   {
    "n": 120,
    "t": "Triangle",
    "s": "triangle",
    "d": "Medium",
    "url": "https://leetcode.com/problems/triangle/",
    "hint": "Triangle: minimum path in the triangle grid"
   }
  ]
 },
 "lcs": {
  "problems": [
   {
    "n": 1143,
    "t": "Longest Common Subsequence",
    "s": "longest-common-subsequence",
    "d": "Medium",
    "url": "https://leetcode.com/problems/longest-common-subsequence/",
    "hint": "Longest Common Subsequence: the 2D string DP table"
   },
   {
    "n": 1092,
    "t": "Shortest Common Supersequence ",
    "s": "shortest-common-supersequence",
    "d": "Hard",
    "url": "https://leetcode.com/problems/shortest-common-supersequence/",
    "hint": "Shortest Common Supersequence (Hard stretch): build it back from the LCS table"
   }
  ]
 },
 "knapsack": {
  "problems": [
   {
    "n": 416,
    "t": "Partition Equal Subset Sum",
    "s": "partition-equal-subset-sum",
    "d": "Medium",
    "url": "https://leetcode.com/problems/partition-equal-subset-sum/",
    "hint": "Partition Equal Subset Sum: subset-sum knapsack decision"
   },
   {
    "n": 494,
    "t": "Target Sum",
    "s": "target-sum",
    "d": "Medium",
    "url": "https://leetcode.com/problems/target-sum/",
    "hint": "Target Sum: assign + / - signs = subset-sum knapsack"
   },
   {
    "n": 1049,
    "t": "Last Stone Weight II",
    "s": "last-stone-weight-ii",
    "d": "Medium",
    "url": "https://leetcode.com/problems/last-stone-weight-ii/",
    "hint": "Last Stone Weight II: partition stones, minimize the difference"
   }
  ],
  "note": "LeetCode has no direct weights-and-values knapsack - it disguises knapsack as subset-sum and partition problems."
 },
 "lis": {
  "problems": [
   {
    "n": 300,
    "t": "Longest Increasing Subsequence",
    "s": "longest-increasing-subsequence",
    "d": "Medium",
    "url": "https://leetcode.com/problems/longest-increasing-subsequence/",
    "hint": "Longest Increasing Subsequence: O(n^2) DP, then O(n log n) tails"
   },
   {
    "n": 673,
    "t": "Number of Longest Increasing Subsequence",
    "s": "number-of-longest-increasing-subsequence",
    "d": "Medium",
    "url": "https://leetcode.com/problems/number-of-longest-increasing-subsequence/",
    "hint": "Number of Longest Increasing Subsequence: count the best sequences too"
   },
   {
    "n": 1671,
    "t": "Minimum Number of Removals to Make Mountain Array",
    "s": "minimum-number-of-removals-to-make-mountain-array",
    "d": "Hard",
    "url": "https://leetcode.com/problems/minimum-number-of-removals-to-make-mountain-array/",
    "hint": "Minimum Number of Removals to Make Mountain Array: LIS from both directions"
   },
   {
    "n": 354,
    "t": "Russian Doll Envelopes",
    "s": "russian-doll-envelopes",
    "d": "Hard",
    "url": "https://leetcode.com/problems/russian-doll-envelopes/",
    "hint": "Russian Doll Envelopes (Hard flagship): sort then LIS in 2D"
   }
  ]
 },
 "trie": {
  "problems": [
   {
    "n": 208,
    "t": "Implement Trie (Prefix Tree)",
    "s": "implement-trie-prefix-tree",
    "d": "Medium",
    "url": "https://leetcode.com/problems/implement-trie-prefix-tree/",
    "hint": "Implement Trie: insert/search/prefix with child maps"
   },
   {
    "n": 211,
    "t": "Design Add and Search Words Data Structure",
    "s": "design-add-and-search-words-data-structure",
    "d": "Medium",
    "url": "https://leetcode.com/problems/design-add-and-search-words-data-structure/",
    "hint": "Design Add and Search Words: wildcard search walks the trie"
   },
   {
    "n": 1268,
    "t": "Search Suggestions System",
    "s": "search-suggestions-system",
    "d": "Medium",
    "url": "https://leetcode.com/problems/search-suggestions-system/",
    "hint": "Search Suggestions System: trie/binary search over sorted products"
   }
  ]
 },
 "segment-tree": {
  "problems": [
   {
    "n": 307,
    "t": "Range Sum Query - Mutable",
    "s": "range-sum-query-mutable",
    "d": "Medium",
    "url": "https://leetcode.com/problems/range-sum-query-mutable/",
    "hint": "Range Sum Query - Mutable: segment tree with point updates"
   },
   {
    "n": 218,
    "t": "The Skyline Problem",
    "s": "the-skyline-problem",
    "d": "Hard",
    "url": "https://leetcode.com/problems/the-skyline-problem/",
    "hint": "The Skyline Problem (Hard stretch): sweep line + segment tree / heap"
   }
  ]
 },
 "fenwick-tree": {
  "problems": [
   {
    "n": 315,
    "t": "Count of Smaller Numbers After Self",
    "s": "count-of-smaller-numbers-after-self",
    "d": "Hard",
    "url": "https://leetcode.com/problems/count-of-smaller-numbers-after-self/",
    "hint": "Count of Smaller Numbers After Self: Fenwick over compressed values"
   },
   {
    "n": 327,
    "t": "Count of Range Sum",
    "s": "count-of-range-sum",
    "d": "Hard",
    "url": "https://leetcode.com/problems/count-of-range-sum/",
    "hint": "Count of Range Sum (Hard stretch): Fenwick prefix counts with coordinate compression"
   }
  ]
 }
};

export const PROGRAMMING_PRACTICE = {
 "how-java-runs": {
  "problems": [
   {
    "n": 237,
    "t": "Delete Node in a Linked List",
    "s": "delete-node-in-a-linked-list",
    "d": "Medium",
    "url": "https://leetcode.com/problems/delete-node-in-a-linked-list/",
    "hint": "Delete Node in a Linked List: you only get the node object - copy the next node's value in; the perfect pass-the-reference example"
   }
  ]
 },
 "types-casting-scope": {
  "problems": [
   {
    "n": 8,
    "t": "String to Integer (atoi)",
    "s": "string-to-integer-atoi",
    "d": "Medium",
    "url": "https://leetcode.com/problems/string-to-integer-atoi/",
    "hint": "String to Integer (atoi): parse digits into an int, watch overflow and casting at the limits"
   }
  ],
  "note": "LeetCode has no direct casting/scope problems - atoi is the closest genuine primitive-types workout."
 },
 "operators-conditions": {
  "problems": [
   {
    "n": 136,
    "t": "Single Number",
    "s": "single-number",
    "d": "Easy",
    "url": "https://leetcode.com/problems/single-number/",
    "hint": "Single Number: the ^ XOR operator cancels pairs - try it in Java, Python and C++"
   },
   {
    "n": 191,
    "t": "Number of 1 Bits",
    "s": "number-of-1-bits",
    "d": "Easy",
    "url": "https://leetcode.com/problems/number-of-1-bits/",
    "hint": "Number of 1 Bits: &, >> and >>> shifts in Java (unsigned shift matters)"
   },
   {
    "n": 371,
    "t": "Sum of Two Integers",
    "s": "sum-of-two-integers",
    "d": "Medium",
    "url": "https://leetcode.com/problems/sum-of-two-integers/",
    "hint": "Sum of Two Integers: build addition from XOR + carries, no + allowed"
   }
  ]
 },
 "loops": {
  "problems": [
   {
    "n": 485,
    "t": "Max Consecutive Ones",
    "s": "max-consecutive-ones",
    "d": "Easy",
    "url": "https://leetcode.com/problems/max-consecutive-ones/",
    "hint": "Max Consecutive Ones: a plain counting loop over the array"
   },
   {
    "n": 414,
    "t": "Third Maximum Number",
    "s": "third-maximum-number",
    "d": "Easy",
    "url": "https://leetcode.com/problems/third-maximum-number/",
    "hint": "Third Maximum Number: one pass tracking the top three values (no sorting)"
   },
   {
    "n": 1502,
    "t": "Can Make Arithmetic Progression From Sequence",
    "s": "can-make-arithmetic-progression-from-sequence",
    "d": "Easy",
    "url": "https://leetcode.com/problems/can-make-arithmetic-progression-from-sequence/",
    "hint": "Can Make Arithmetic Progression: loop to find the gap, loop again to verify"
   }
  ]
 },
 "methods-recursion": {
  "problems": [
   {
    "n": 509,
    "t": "Fibonacci Number",
    "s": "fibonacci-number",
    "d": "Easy",
    "url": "https://leetcode.com/problems/fibonacci-number/",
    "hint": "Fibonacci Number: write it as a recursive method, count the repeated calls"
   },
   {
    "n": 231,
    "t": "Power of Two",
    "s": "power-of-two",
    "d": "Easy",
    "url": "https://leetcode.com/problems/power-of-two/",
    "hint": "Power of Two: recursion by halving - a tiny recursive method"
   },
   {
    "n": 70,
    "t": "Climbing Stairs",
    "s": "climbing-stairs",
    "d": "Easy",
    "url": "https://leetcode.com/problems/climbing-stairs/",
    "hint": "Climbing Stairs: the same recursion, then refined into a loop method"
   }
  ]
 },
 "arrays-1d": {
  "problems": [
   {
    "n": 88,
    "t": "Merge Sorted Array",
    "s": "merge-sorted-array",
    "d": "Easy",
    "url": "https://leetcode.com/problems/merge-sorted-array/",
    "hint": "Merge Sorted Array: merge into the spare space at the end of one array"
   },
   {
    "n": 26,
    "t": "Remove Duplicates from Sorted Array",
    "s": "remove-duplicates-from-sorted-array",
    "d": "Easy",
    "url": "https://leetcode.com/problems/remove-duplicates-from-sorted-array/",
    "hint": "Remove Duplicates from Sorted Array: in-place compaction with a write index"
   },
   {
    "n": 283,
    "t": "Move Zeroes",
    "s": "move-zeroes",
    "d": "Easy",
    "url": "https://leetcode.com/problems/move-zeroes/",
    "hint": "Move Zeroes: read/write pointers compact the array in place"
   }
  ]
 },
 "arrays-2d": {
  "problems": [
   {
    "n": 867,
    "t": "Transpose Matrix",
    "s": "transpose-matrix",
    "d": "Easy",
    "url": "https://leetcode.com/problems/transpose-matrix/",
    "hint": "Transpose of Matrix: swap [i][j] with [j][i] in a new 2D array"
   },
   {
    "n": 54,
    "t": "Spiral Matrix",
    "s": "spiral-matrix",
    "d": "Medium",
    "url": "https://leetcode.com/problems/spiral-matrix/",
    "hint": "Spiral Matrix: four boundary loops over the 2D array"
   },
   {
    "n": 48,
    "t": "Rotate Image",
    "s": "rotate-image",
    "d": "Medium",
    "url": "https://leetcode.com/problems/rotate-image/",
    "hint": "Rotate Image: transpose then reverse rows, done in place"
   }
  ]
 },
 "strings": {
  "problems": [
   {
    "n": 125,
    "t": "Valid Palindrome",
    "s": "valid-palindrome",
    "d": "Easy",
    "url": "https://leetcode.com/problems/valid-palindrome/",
    "hint": "Valid Palindrome: two pointers + Character.isLetterOrDigit in Java"
   },
   {
    "n": 344,
    "t": "Reverse String",
    "s": "reverse-string",
    "d": "Easy",
    "url": "https://leetcode.com/problems/reverse-string/",
    "hint": "Reverse String: swap chars in the char array (strings are immutable - convert first)"
   },
   {
    "n": 242,
    "t": "Valid Anagram",
    "s": "valid-anagram",
    "d": "Easy",
    "url": "https://leetcode.com/problems/valid-anagram/",
    "hint": "Valid Anagram: count characters with an int[26] frequency array"
   },
   {
    "n": 67,
    "t": "Add Binary",
    "s": "add-binary",
    "d": "Medium",
    "url": "https://leetcode.com/problems/add-binary/",
    "hint": "Add Binary: build the result with StringBuilder, carry logic by hand"
   }
  ]
 },
 "classes-constructors": {
  "problems": [
   {
    "n": 705,
    "t": "Design HashSet",
    "s": "design-hashset",
    "d": "Easy",
    "url": "https://leetcode.com/problems/design-hashset/",
    "hint": "Design HashSet: a class whose only field is a boolean array, methods add/remove/contains"
   },
   {
    "n": 707,
    "t": "Design Linked List",
    "s": "design-linked-list",
    "d": "Medium",
    "url": "https://leetcode.com/problems/design-linked-list/",
    "hint": "Design Linked List: a class wrapping nodes with get/add/delete methods"
   }
  ]
 },
 "encapsulation-inheritance": {
  "problems": [
   {
    "n": 225,
    "t": "Implement Stack using Queues",
    "s": "implement-stack-using-queues",
    "d": "Easy",
    "url": "https://leetcode.com/problems/implement-stack-using-queues/",
    "hint": "Implement Stack using Queues: private queue field, public stack methods only"
   },
   {
    "n": 232,
    "t": "Implement Queue using Stacks",
    "s": "implement-queue-using-stacks",
    "d": "Easy",
    "url": "https://leetcode.com/problems/implement-queue-using-stacks/",
    "hint": "Implement Queue using Stacks: hide the two stacks behind push/pop/empty"
   },
   {
    "n": 155,
    "t": "Min Stack",
    "s": "min-stack",
    "d": "Medium",
    "url": "https://leetcode.com/problems/min-stack/",
    "hint": "Min Stack: private stack + private min-stack - encapsulation in action"
   }
  ]
 },
 "abstraction-polymorphism": {
  "problems": [
   {
    "n": 146,
    "t": "LRU Cache",
    "s": "lru-cache",
    "d": "Medium",
    "url": "https://leetcode.com/problems/lru-cache/",
    "hint": "LRU Cache: get/put interface with a fixed capacity contract - behaviour hides behind the methods"
   },
   {
    "n": 381,
    "t": "Insert Delete GetRandom O(1) - Duplicates allowed",
    "s": "insert-delete-getrandom-o1-duplicates-allowed",
    "d": "Hard",
    "url": "https://leetcode.com/problems/insert-delete-getrandom-o1-duplicates-allowed/",
    "hint": "Insert Delete GetRandom O(1): design the class contract (hash map + list), then honour it"
   }
  ]
 },
 "library-system": {
  "problems": [
   {
    "n": 355,
    "t": "Design Twitter",
    "s": "design-twitter",
    "d": "Medium",
    "url": "https://leetcode.com/problems/design-twitter/",
    "hint": "Design Twitter: the closest LeetCode cousin of a capstone - post, feed, follow/unfollow as one complete class"
   }
  ],
  "note": "Your Library System capstone in this lesson is the real practice; 355 is its LeetCode-sized cousin."
 },
 "collections-overview": {
  "problems": [
   {
    "n": 217,
    "t": "Contains Duplicate",
    "s": "contains-duplicate",
    "d": "Easy",
    "url": "https://leetcode.com/problems/contains-duplicate/",
    "hint": "Contains Duplicate: reach for a Set when only membership matters"
   },
   {
    "n": 933,
    "t": "Number of Recent Calls",
    "s": "number-of-recent-calls",
    "d": "Easy",
    "url": "https://leetcode.com/problems/number-of-recent-calls/",
    "hint": "Number of Recent Calls: a Queue holding the sliding time window"
   },
   {
    "n": 347,
    "t": "Top K Frequent Elements",
    "s": "top-k-frequent-elements",
    "d": "Medium",
    "url": "https://leetcode.com/problems/top-k-frequent-elements/",
    "hint": "Top K Frequent Elements: a Map for counts, then selection by count"
   },
   {
    "n": 239,
    "t": "Sliding Window Maximum",
    "s": "sliding-window-maximum",
    "d": "Hard",
    "url": "https://leetcode.com/problems/sliding-window-maximum/",
    "hint": "Sliding Window Maximum (Hard): a Deque keeps window candidates in order"
   }
  ]
 },
 "list-iteration": {
  "problems": [
   {
    "n": 203,
    "t": "Remove Linked List Elements",
    "s": "remove-linked-list-elements",
    "d": "Easy",
    "url": "https://leetcode.com/problems/remove-linked-list-elements/",
    "hint": "Remove Linked List Elements: delete safely while traversing - prev pointer here, Iterator.remove() in Java collections"
   },
   {
    "n": 206,
    "t": "Reverse Linked List",
    "s": "reverse-linked-list",
    "d": "Easy",
    "url": "https://leetcode.com/problems/reverse-linked-list/",
    "hint": "Reverse Linked List: traverse-and-rewire a LinkedList chain"
   },
   {
    "n": 19,
    "t": "Remove Nth Node From End of List",
    "s": "remove-nth-node-from-end-of-list",
    "d": "Medium",
    "url": "https://leetcode.com/problems/remove-nth-node-from-end-of-list/",
    "hint": "Remove Nth Node From End of List: two pointers over list iteration"
   }
  ]
 },
 "hashmap-frequency": {
  "problems": [
   {
    "n": 1,
    "t": "Two Sum",
    "s": "two-sum",
    "d": "Easy",
    "url": "https://leetcode.com/problems/two-sum/",
    "hint": "Two Sum: HashMap<Integer,Integer> complement lookup in Java (dict/array in other tabs)"
   },
   {
    "n": 387,
    "t": "First Unique Character in a String",
    "s": "first-unique-character-in-a-string",
    "d": "Easy",
    "url": "https://leetcode.com/problems/first-unique-character-in-a-string/",
    "hint": "First Unique Character in a String: frequency HashMap, then scan in order"
   },
   {
    "n": 49,
    "t": "Group Anagrams",
    "s": "group-anagrams",
    "d": "Medium",
    "url": "https://leetcode.com/problems/group-anagrams/",
    "hint": "Group Anagrams: HashMap from sorted-letter key to list"
   }
  ]
 },
 "queue-deque-pq": {
  "problems": [
   {
    "n": 703,
    "t": "Kth Largest Element in a Stream",
    "s": "kth-largest-element-in-a-stream",
    "d": "Easy",
    "url": "https://leetcode.com/problems/kth-largest-element-in-a-stream/",
    "hint": "Kth Largest Element in a Stream: PriorityQueue keeps the current top-k"
   },
   {
    "n": 622,
    "t": "Design Circular Queue",
    "s": "design-circular-queue",
    "d": "Medium",
    "url": "https://leetcode.com/problems/design-circular-queue/",
    "hint": "Design Circular Queue: array-backed queue with wrap-around indices"
   },
   {
    "n": 641,
    "t": "Design Circular Deque",
    "s": "design-circular-deque",
    "d": "Medium",
    "url": "https://leetcode.com/problems/design-circular-deque/",
    "hint": "Design Circular Deque: extend the circular array to both ends"
   }
  ]
 },
 "stack-complete": {
  "problems": [
   {
    "n": 20,
    "t": "Valid Parentheses",
    "s": "valid-parentheses",
    "d": "Easy",
    "url": "https://leetcode.com/problems/valid-parentheses/",
    "hint": "Valid Parentheses: Stack/ArrayDeque push-pop matching in Java"
   },
   {
    "n": 150,
    "t": "Evaluate Reverse Polish Notation",
    "s": "evaluate-reverse-polish-notation",
    "d": "Medium",
    "url": "https://leetcode.com/problems/evaluate-reverse-polish-notation/",
    "hint": "Evaluate Reverse Polish Notation: a stack machine - push operands, pop to operate"
   }
  ]
 },
 "exceptions": {
  "problems": [
   {
    "n": 7,
    "t": "Reverse Integer",
    "s": "reverse-integer",
    "d": "Medium",
    "url": "https://leetcode.com/problems/reverse-integer/",
    "hint": "Reverse Integer: guard the overflow BEFORE it happens (check bounds, return 0) - defensive style instead of exceptions"
   }
  ],
  "note": "LeetCode problems never use try/catch - this is the closest defensive-programming cousin. Your exception practice stays in this lesson's exercises."
 },
 "generics": {
  "problems": [],
  "note": "Honest note: LeetCode signatures are pre-typed (int[], String), so generic syntax is never tested there. Practice generics with this lesson's own generic Stack/Map exercises instead of forcing a link."
 },
 "lambdas-streams": {
  "problems": [
   {
    "n": 349,
    "t": "Intersection of Two Arrays",
    "s": "intersection-of-two-arrays",
    "d": "Easy",
    "url": "https://leetcode.com/problems/intersection-of-two-arrays/",
    "hint": "Intersection of Two Arrays: write it as a streams pipeline (distinct + filter), then compare with the loop version"
   },
   {
    "n": 692,
    "t": "Top K Frequent Words",
    "s": "top-k-frequent-words",
    "d": "Medium",
    "url": "https://leetcode.com/problems/top-k-frequent-words/",
    "hint": "Top K Frequent Words: counting entries, then sorted with a lambda comparator"
   },
   {
    "n": 973,
    "t": "K Closest Points to Origin",
    "s": "k-closest-points-to-origin",
    "d": "Medium",
    "url": "https://leetcode.com/problems/k-closest-points-to-origin/",
    "hint": "K Closest Points to Origin: stream sorted by a distance lambda/comparator"
   }
  ]
 },
 "jvm-memory": {
  "problems": [],
  "note": "Honest note: LeetCode cannot test JVM stack/heap, GC, or class loading - those are runtime concepts. Practice them with this lesson's stack-vs-heap tracing exercises."
 },
 "threads": {
  "problems": [
   {
    "n": 1114,
    "t": "Print in Order",
    "s": "print-in-order",
    "d": "Easy",
    "url": "https://leetcode.com/problems/print-in-order/",
    "hint": "Print in Order: three threads must run in sequence - synchronization basics"
   },
   {
    "n": 1115,
    "t": "Print FooBar Alternately",
    "s": "print-foobar-alternately",
    "d": "Medium",
    "url": "https://leetcode.com/problems/print-foobar-alternately/",
    "hint": "Print FooBar Alternately: two threads handing turns with locks/conditions"
   },
   {
    "n": 1195,
    "t": "Fizz Buzz Multithreaded",
    "s": "fizz-buzz-multithreaded",
    "d": "Medium",
    "url": "https://leetcode.com/problems/fizz-buzz-multithreaded/",
    "hint": "FizzBuzz Multithreaded: several threads coordinate one shared counter"
   }
  ],
  "note": "A rare LeetCode gift: real concurrency problems. Solve in Java with locks/semaphores."
 },
 "packages-files-debug": {
  "problems": [],
  "note": "Honest note: LeetCode input arrives in memory - no packages, files, or file I/O are ever tested. Practice with this lesson's file/debugging exercises."
 },
 "build-test-backend": {
  "problems": [],
  "note": "Honest note: LeetCode is an algorithm judge - no build tools, JUnit, JDBC, or REST endpoints. Practice those with this lesson's own build/test/backend exercises."
 }
};

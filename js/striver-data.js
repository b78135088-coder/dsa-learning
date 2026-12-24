/**
 * Striver Sheet (Take U Forward A2Z DSA Sheet) practice data.
 * Per DSA topic: flagship sheet problems with a one-line tutor hint.
 * Titles/categories come from the live Striver sheet (Prep-Hub syllabus
 * payload, extracted 2026-12-24); practice URLs use the canonical
 * takeuforward.org/practice/dsa/<slug> pages (verified against the live
 * site sitemap). `sol` links the written solution article when the sheet
 * has one, else its video solution, else the problem page (which lists
 * all solutions). Topics the sheet does not cover yet carry an honest note.
 * Structure: { [topicSlug]: { note?: string, problems: [{t,s,url,sol,solKind,c?,hint}] } }
 */

export const STRIVER_PRACTICE = {
 "big-o-basics": {
  "problems": [
   {
    "t": "Count all Digits of a Number",
    "s": "count-all-digits-of-a-number",
    "url": "https://takeuforward.org/practice/dsa/count-all-digits-of-a-number",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/maths-and-number-theory/count-digits-in-a-number",
    "solKind": "Written solution",
    "hint": "Count digits: feel how work grows as the number grows"
   },
   {
    "t": "Check for Prime Number",
    "s": "check-for-prime-number",
    "url": "https://takeuforward.org/practice/dsa/check-for-prime-number",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/maths-and-number-theory/check-whether-a-number-is-prime",
    "solKind": "Written solution",
    "hint": "Prime check by trial division — growth you can feel"
   }
  ],
  "note": "Striver teaches Big-O in Learn-the-Basics theory; these two make growth tangible."
 },
 "array-traversal": {
  "problems": [
   {
    "t": "Largest Element",
    "s": "largest-element",
    "url": "https://takeuforward.org/practice/dsa/largest-element",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/arrays/find-the-largest-element-in-an-array",
    "solKind": "Written solution",
    "hint": "One pass keeping the champion value"
   },
   {
    "t": "Sum of Array Elements",
    "s": "sum-of-array-elements",
    "url": "https://takeuforward.org/practice/dsa/sum-of-array-elements",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/arrays/sum-of-array",
    "solKind": "Written solution",
    "hint": "Add every element in a single loop"
   },
   {
    "t": "Maximum Consecutive Ones",
    "s": "maximum-consecutive-ones",
    "url": "https://takeuforward.org/practice/dsa/maximum-consecutive-ones",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/sliding-window-and-two-pointers/maximum-consecutive-ones-in-a-binary-array",
    "solKind": "Written solution",
    "hint": "Count the current run, reset on zero"
   }
  ]
 },
 "amortized-analysis": {
  "problems": [
   {
    "t": "Implement Queue using Stack",
    "s": "implement-queue-using-stack",
    "url": "https://takeuforward.org/practice/dsa/implement-queue-using-stack",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/stacks-and-queues/implement-a-queue-using-stacks",
    "solKind": "Written solution",
    "hint": "Each element moves twice total — cheap on average"
   },
   {
    "t": "Kth largest element in a stream of running integers",
    "s": "kth-largest-element-in-a-stream-of-running-integers",
    "url": "https://takeuforward.org/practice/dsa/kth-largest-element-in-a-stream-of-running-integers",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/heaps-and-priority-queues/kth-largest-element-stream",
    "solKind": "Written solution",
    "hint": "Streaming top-k stays cheap on average"
   }
  ],
  "note": "No dedicated amortized chapter in the sheet — these show the amortized idea in action."
 },
 "recursion-basics": {
  "problems": [
   {
    "t": "Sum of First N Numbers",
    "s": "sum-of-first-n-numbers",
    "url": "https://takeuforward.org/practice/dsa/sum-of-first-n-numbers",
    "sol": "https://takeuforward.org/practice/dsa/sum-of-first-n-numbers",
    "solKind": "Solutions on problem page",
    "hint": "Sum 1..n by calling yourself with n-1"
   },
   {
    "t": "Factorial of a Given Number",
    "s": "factorial-of-a-given-number-ii",
    "url": "https://takeuforward.org/practice/dsa/factorial-of-a-given-number-ii",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/recursion-and-backtracking/factorial-of-a-number-using-recursion",
    "solKind": "Written solution",
    "hint": "Factorial recursion with a clear base case"
   },
   {
    "t": "Fibonacci Number",
    "s": "fibonacci-number",
    "url": "https://takeuforward.org/practice/dsa/fibonacci-number",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/recursion-and-backtracking/fibonacci-number",
    "solKind": "Written solution",
    "hint": "Fibonacci recursion — and why it explodes"
   }
  ]
 },
 "gcd-euclid": {
  "problems": [
   {
    "t": "GCD of Two Numbers",
    "s": "gcd-of-two-numbers",
    "url": "https://takeuforward.org/practice/dsa/gcd-of-two-numbers",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/maths-and-number-theory/gcd-euclidean-algorithm",
    "solKind": "Written solution",
    "hint": "Euclid's algorithm: gcd(a,b) = gcd(b, a mod b)"
   },
   {
    "t": "LCM of two numbers",
    "s": "lcm-of-two-numbers",
    "url": "https://takeuforward.org/practice/dsa/lcm-of-two-numbers",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/maths-and-number-theory/lcm-of-two-numbers",
    "solKind": "Written solution",
    "hint": "LCM from GCD: a × b / gcd"
   },
   {
    "t": "Divisors of a Number",
    "s": "divisors-of-a-number",
    "url": "https://takeuforward.org/practice/dsa/divisors-of-a-number",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/maths-and-number-theory/count-divisors",
    "solKind": "Written solution",
    "hint": "Enumerate divisors in pairs up to sqrt"
   }
  ]
 },
 "bit-operations": {
  "problems": [
   {
    "t": "Single Number - I",
    "s": "single-number---i",
    "url": "https://takeuforward.org/practice/dsa/single-number---i",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/bit-manipulation/single-number-i",
    "solKind": "Written solution",
    "hint": "XOR cancels every pair, the lone number survives"
   },
   {
    "t": "Single Number - II",
    "s": "single-number---ii",
    "url": "https://takeuforward.org/practice/dsa/single-number---ii",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/bit-manipulation/single-number-ii",
    "solKind": "Written solution",
    "hint": "Count bits per position to find the once-occurring number"
   },
   {
    "t": "XOR of numbers in a given range",
    "s": "xor-of-numbers-in-a-given-range",
    "url": "https://takeuforward.org/practice/dsa/xor-of-numbers-in-a-given-range",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/bit-manipulation/xor-of-numbers-in-a-range-l-to-r",
    "solKind": "Written solution",
    "hint": "Prefix XOR: xor(1..n) follows a 4-cycle pattern"
   }
  ]
 },
 "sieve-eratosthenes": {
  "problems": [
   {
    "t": "Print all primes till N",
    "s": "print-all-primes-till-n",
    "url": "https://takeuforward.org/practice/dsa/print-all-primes-till-n",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/maths-and-number-theory/print-all-primes-till-n-sieve-of-eratosthenes",
    "solKind": "Written solution",
    "hint": "Sieve of Eratosthenes: cross out multiples"
   },
   {
    "t": "Prime factorisation of a Number",
    "s": "prime-factorisation-of-a-number",
    "url": "https://takeuforward.org/practice/dsa/prime-factorisation-of-a-number",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/maths-and-number-theory/prime-factorisation-of-a-number",
    "solKind": "Written solution",
    "hint": "Break a number into its prime factors"
   },
   {
    "t": "Count primes in range L to R",
    "s": "count-primes-in-range-l-to-r",
    "url": "https://takeuforward.org/practice/dsa/count-primes-in-range-l-to-r",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/maths-and-number-theory/count-primes-in-range-l-to-r",
    "solKind": "Written solution",
    "hint": "Sieve once, answer range prime counts"
   }
  ]
 },
 "modular-arithmetic": {
  "problems": [
   {
    "t": "Reverse a number",
    "s": "reverse-a-number",
    "url": "https://takeuforward.org/practice/dsa/reverse-a-number",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/maths-and-number-theory/reverse-digits-of-a-number",
    "solKind": "Written solution",
    "hint": "Digit extraction with % 10 — modulo in action"
   },
   {
    "t": "Check if the Number is Armstrong",
    "s": "check-if-the-number-if-armstrong",
    "url": "https://takeuforward.org/practice/dsa/check-if-the-number-if-armstrong",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/maths-and-number-theory/armstrong-number",
    "solKind": "Written solution",
    "hint": "Powers of digits checked modulo-style against the number"
   }
  ],
  "note": "Striver covers modulo through digit-extraction and divisor problems; there is no dedicated modular-exponentiation problem in the sheet."
 },
 "prefix-sums": {
  "problems": [
   {
    "t": "Binary Subarrays With Sum",
    "s": "binary-subarrays-with-sum",
    "url": "https://takeuforward.org/practice/dsa/binary-subarrays-with-sum",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/sliding-window-and-two-pointers/binary-subarrays-with-sum",
    "solKind": "Written solution",
    "hint": "Count subarrays by prefix sums (0/1 case)"
   },
   {
    "t": "Count number of Nice subarrays",
    "s": "count-number-of-nice-subarrays",
    "url": "https://takeuforward.org/practice/dsa/count-number-of-nice-subarrays",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/sliding-window-and-two-pointers/count-nice-subarrays",
    "solKind": "Written solution",
    "hint": "Odd-count prefix parity counting"
   }
  ]
 },
 "two-pointers": {
  "problems": [
   {
    "t": "3 Sum",
    "s": "3-sum",
    "url": "https://takeuforward.org/practice/dsa/3-sum",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/arrays/3sum",
    "solKind": "Written solution",
    "hint": "Sort, fix one, two pointers for the pair",
    "c": "Medium"
   },
   {
    "t": "Trapping Rainwater",
    "s": "trapping-rainwater",
    "url": "https://takeuforward.org/practice/dsa/trapping-rainwater",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/sliding-window-and-two-pointers/trapping-rain-water",
    "solKind": "Written solution",
    "hint": "Left/right maximums meet in the middle (Hard)"
   },
   {
    "t": "Next Permutation",
    "s": "next-permutation",
    "url": "https://takeuforward.org/practice/dsa/next-permutation",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/recursion-and-backtracking/next-permutation",
    "solKind": "Written solution",
    "hint": "Find the pivot from the right, then reverse the suffix",
    "c": "Medium"
   }
  ]
 },
 "move-zeroes": {
  "problems": [
   {
    "t": "Move Zeros to End",
    "s": "move-zeros-to-end",
    "url": "https://takeuforward.org/practice/dsa/move-zeros-to-end",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/arrays/move-zeros-to-the-end-of-an-array",
    "solKind": "Written solution",
    "hint": "Compact non-zeros to the front, zeros follow"
   },
   {
    "t": "Remove duplicates from sorted array",
    "s": "remove-duplicates-from-sorted-array",
    "url": "https://takeuforward.org/practice/dsa/remove-duplicates-from-sorted-array",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/arrays/remove-duplicates-from-a-sorted-array-in-place",
    "solKind": "Written solution",
    "hint": "In-place write pointer keeps survivors"
   }
  ]
 },
 "kadane": {
  "problems": [
   {
    "t": "Kadane's Algorithm",
    "s": "kadane's-algorithm",
    "url": "https://takeuforward.org/practice/dsa/kadane's-algorithm",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/arrays/kadanes-algorithm",
    "solKind": "Written solution",
    "hint": "Maximum subarray: keep the best sum ending here",
    "c": "Medium"
   },
   {
    "t": "Maximum Product Subarray in an Array",
    "s": "maximum-product-subarray-in-an-array",
    "url": "https://takeuforward.org/practice/dsa/maximum-product-subarray-in-an-array",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/sliding-window-and-two-pointers/maximum-product-subarray",
    "solKind": "Written solution",
    "hint": "Track max and min products — negatives flip them",
    "c": "Hard"
   }
  ]
 },
 "sliding-window": {
  "problems": [
   {
    "t": "Maximum Points You Can Obtain from Cards",
    "s": "maximum-points-you-can-obtain-from-cards-",
    "url": "https://takeuforward.org/practice/dsa/maximum-points-you-can-obtain-from-cards-",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/sliding-window-and-two-pointers/maximum-points-you-can-obtain-from-cards",
    "solKind": "Written solution",
    "hint": "Fixed-size window: slide and keep the best total"
   },
   {
    "t": "Longest Repeating Character Replacement",
    "s": "longest-repeating-character-replacement",
    "url": "https://takeuforward.org/practice/dsa/longest-repeating-character-replacement",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/strings/longest-repeating-character-replacement",
    "solKind": "Written solution",
    "hint": "Window + most frequent letter"
   },
   {
    "t": "Minimum Window Substring",
    "s": "minimum-window-substring-",
    "url": "https://takeuforward.org/practice/dsa/minimum-window-substring-",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/sliding-window-and-two-pointers/minimum-window-substring",
    "solKind": "Written solution",
    "hint": "Expand until valid, shrink to the minimum (Hard)"
   }
  ]
 },
 "matrix-traversal": {
  "problems": [
   {
    "t": "Print the matrix in spiral manner",
    "s": "print-the-matrix-in-spiral-manner",
    "url": "https://takeuforward.org/practice/dsa/print-the-matrix-in-spiral-manner",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/multi-dimensional-arrays/spiral-traversal-of-a-matrix",
    "solKind": "Written solution",
    "hint": "Spiral order by shrinking four walls",
    "c": "Medium"
   },
   {
    "t": "Rotate matrix by 90 degrees",
    "s": "rotate-matrix-by-90-degrees",
    "url": "https://takeuforward.org/practice/dsa/rotate-matrix-by-90-degrees",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/multi-dimensional-arrays/rotate-matrix-90-degrees-clockwise",
    "solKind": "Written solution",
    "hint": "Transpose, then reverse every row",
    "c": "Medium"
   }
  ]
 },
 "hash-map-basics": {
  "problems": [
   {
    "t": "Highest Occurring Element in an Array",
    "s": "highest-occurring-element-in-an-array",
    "url": "https://takeuforward.org/practice/dsa/highest-occurring-element-in-an-array",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/hashing/highest-freq-element",
    "solKind": "Written solution",
    "hint": "Frequency map: find the most common value"
   },
   {
    "t": "Valid Anagram",
    "s": "valid-anagram",
    "url": "https://takeuforward.org/practice/dsa/valid-anagram",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/hashing/check-if-two-strings-are-anagrams",
    "solKind": "Written solution",
    "hint": "Frequency count of every character"
   }
  ]
 },
 "frequency-count": {
  "problems": [
   {
    "t": "Sum of Highest and Lowest Frequency",
    "s": "sum-of-highest-and-lowest-frequency",
    "url": "https://takeuforward.org/practice/dsa/sum-of-highest-and-lowest-frequency",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/hashing/sum-of-highest-and-lowest-frequency",
    "solKind": "Written solution",
    "hint": "Frequency map, then pick max/min counts"
   },
   {
    "t": "Second Highest Occurring Element",
    "s": "second-highest-occurring-element",
    "url": "https://takeuforward.org/practice/dsa/second-highest-occurring-element",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/hashing/second-highest-occurring-element",
    "solKind": "Written solution",
    "hint": "Track the top two frequencies in one pass"
   },
   {
    "t": "Sort Characters by Frequency",
    "s": "sort-characters-by-frequency",
    "url": "https://takeuforward.org/practice/dsa/sort-characters-by-frequency",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/hashing/sort-characters-by-frequency",
    "solKind": "Written solution",
    "hint": "Bucket letters by their count"
   }
  ]
 },
 "frequency-table": {
  "problems": [
   {
    "t": "Majority Element-I",
    "s": "majority-element-i",
    "url": "https://takeuforward.org/practice/dsa/majority-element-i",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/hashing/majority-element-n-by-2",
    "solKind": "Written solution",
    "hint": "Candidate + verification count (Boyer-Moore)",
    "c": "Medium"
   },
   {
    "t": "Find the repeating and missing number",
    "s": "find-the-repeating-and-missing-number",
    "url": "https://takeuforward.org/practice/dsa/find-the-repeating-and-missing-number",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/arrays/find-the-missing-and-repeating-numbers-in-an-array",
    "solKind": "Written solution",
    "hint": "Frequency marking reveals duplicate and missing",
    "c": "Hard"
   }
  ]
 },
 "two-sum": {
  "problems": [
   {
    "t": "Two Sum",
    "s": "two-sum",
    "url": "https://takeuforward.org/practice/dsa/two-sum",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/hashing/two-sum",
    "solKind": "Written solution",
    "hint": "Complement lookup in a hash map, one pass",
    "c": "Medium"
   },
   {
    "t": "4 Sum",
    "s": "4-sum",
    "url": "https://takeuforward.org/practice/dsa/4-sum",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/arrays/4sum",
    "solKind": "Written solution",
    "hint": "Sort + two pointers, extending Two Sum",
    "c": "Medium"
   }
  ]
 },
 "longest-consecutive": {
  "problems": [
   {
    "t": "Longest Consecutive Sequence in an Array",
    "s": "longest-consecutive-sequence-in-an-array",
    "url": "https://takeuforward.org/practice/dsa/longest-consecutive-sequence-in-an-array",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/hashing/longest-consecutive-sequence-in-an-array",
    "solKind": "Written solution",
    "hint": "Hash set: only extend runs from sequence starts"
   }
  ],
  "note": "One flagship problem in the sheet — depth over filler."
 },
 "group-anagrams": {
  "problems": [
   {
    "t": "Group Words by Anagrams",
    "s": "group-words-by-anagrams",
    "url": "https://takeuforward.org/practice/dsa/group-words-by-anagrams",
    "sol": "https://takeuforward.org/practice/dsa/group-words-by-anagrams",
    "solKind": "Solutions on problem page",
    "hint": "Sorted letters as the group key"
   }
  ],
  "note": "The sheet's anagram-check problem (Valid Anagram) is in the Hashing lesson; grouping is the same sorted-key idea."
 },
 "linear-search": {
  "problems": [
   {
    "t": "Linear Search",
    "s": "linear-search",
    "url": "https://takeuforward.org/practice/dsa/linear-search",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/arrays/linear-search-algorithm",
    "solKind": "Written solution",
    "hint": "Scan targets one by one — the baseline everything optimizes"
   },
   {
    "t": "Check if the Array is Sorted I",
    "s": "check-if-the-array-is-sorted-i",
    "url": "https://takeuforward.org/practice/dsa/check-if-the-array-is-sorted-i",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/arrays/check-if-an-array-is-sorted-in-ascending-order",
    "solKind": "Written solution",
    "hint": "One pass comparing neighbours"
   }
  ]
 },
 "binary-search": {
  "problems": [
   {
    "t": "Search X in sorted array",
    "s": "search-x-in-sorted-array",
    "url": "https://takeuforward.org/practice/dsa/search-x-in-sorted-array",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/binary-search/binary-search-algorithm",
    "solKind": "Written solution",
    "hint": "Plain half-interval binary search"
   },
   {
    "t": "Find square root of a number",
    "s": "find-square-root-of-a-number",
    "url": "https://takeuforward.org/practice/dsa/find-square-root-of-a-number",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/binary-search/square-root-of-a-number",
    "solKind": "Written solution",
    "hint": "Binary search on the answer value"
   }
  ]
 },
 "lower-upper-bounds": {
  "problems": [
   {
    "t": "Lower Bound",
    "s": "lower-bound-",
    "url": "https://takeuforward.org/practice/dsa/lower-bound-",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/binary-search/lower-bound-in-sorted-array",
    "solKind": "Written solution",
    "hint": "First position where value >= target"
   },
   {
    "t": "Upper Bound",
    "s": "upper-bound",
    "url": "https://takeuforward.org/practice/dsa/upper-bound",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/binary-search/upper-bound-in-sorted-array",
    "solKind": "Written solution",
    "hint": "First position where value > target"
   },
   {
    "t": "Floor and Ceil in Sorted Array",
    "s": "floor-and-ceil-in-sorted-array",
    "url": "https://takeuforward.org/practice/dsa/floor-and-ceil-in-sorted-array",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/binary-search/floor-and-ceil-in-sorted-array",
    "solKind": "Written solution",
    "hint": "Nearest values on both sides via bounds"
   }
  ]
 },
 "first-last-occurrence": {
  "problems": [
   {
    "t": "First and last occurrence",
    "s": "first-and-last-occurrence",
    "url": "https://takeuforward.org/practice/dsa/first-and-last-occurrence",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/arrays/last-occurrence-in-a-sorted-array",
    "solKind": "Written solution",
    "hint": "Two bound searches, left and right"
   },
   {
    "t": "Count Occurrences in a Sorted Array",
    "s": "count-occurrences-in-a-sorted-array",
    "url": "https://takeuforward.org/practice/dsa/count-occurrences-in-a-sorted-array",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/arrays/count-occurrences-in-a-sorted-array",
    "solKind": "Written solution",
    "hint": "upper bound − lower bound = frequency"
   }
  ]
 },
 "rotated-array-search": {
  "problems": [
   {
    "t": "Search in rotated sorted array-I",
    "s": "search-in-rotated-sorted-array-i",
    "url": "https://takeuforward.org/practice/dsa/search-in-rotated-sorted-array-i",
    "sol": "https://takeuforward.org/practice/dsa/search-in-rotated-sorted-array-i",
    "solKind": "Solutions on problem page",
    "hint": "One half is always fully sorted"
   },
   {
    "t": "Find minimum in Rotated Sorted Array",
    "s": "find-minimum-in-rotated-sorted-array",
    "url": "https://takeuforward.org/practice/dsa/find-minimum-in-rotated-sorted-array",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/binary-search/find-minimum-in-rotated-sorted-array",
    "solKind": "Written solution",
    "hint": "Compare midpoint with the right end"
   },
   {
    "t": "Search in rotated sorted array-II",
    "s": "search-in-rotated-sorted-array-2",
    "url": "https://takeuforward.org/practice/dsa/search-in-rotated-sorted-array-2",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/binary-search/search-in-rotated-sorted-array-ii",
    "solKind": "Written solution",
    "hint": "Duplicates variant: shrink both ends"
   }
  ]
 },
 "binary-search-answer": {
  "problems": [
   {
    "t": "Koko eating bananas",
    "s": "koko-eating-bananas",
    "url": "https://takeuforward.org/practice/dsa/koko-eating-bananas",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/binary-search/koko-eating-bananas",
    "solKind": "Written solution",
    "hint": "Feasibility check inside binary search"
   },
   {
    "t": "Minimum days to make M bouquets",
    "s": "minimum-days-to-make-m-bouquets",
    "url": "https://takeuforward.org/practice/dsa/minimum-days-to-make-m-bouquets",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/sliding-window-and-two-pointers/minimum-days-to-make-m-bouquets",
    "solKind": "Written solution",
    "hint": "Binary search the days"
   },
   {
    "t": "Aggressive Cows",
    "s": "aggressive-cows",
    "url": "https://takeuforward.org/practice/dsa/aggressive-cows",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/binary-search/aggressive-cows",
    "solKind": "Written solution",
    "hint": "Maximize the minimum distance between placed cows"
   },
   {
    "t": "Book Allocation Problem",
    "s": "book-allocation-problem",
    "url": "https://takeuforward.org/practice/dsa/book-allocation-problem",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/binary-search/book-allocation-problem",
    "solKind": "Written solution",
    "hint": "Smallest maximum pages per student"
   },
   {
    "t": "Split array - largest sum",
    "s": "split-array---largest-sum",
    "url": "https://takeuforward.org/practice/dsa/split-array---largest-sum",
    "sol": "https://takeuforward.org/practice/dsa/split-array---largest-sum",
    "solKind": "Solutions on problem page",
    "hint": "Smallest possible largest piece sum"
   }
  ]
 },
 "bubble-sort": {
  "problems": [
   {
    "t": "Bubble Sort",
    "s": "bubble-sort",
    "url": "https://takeuforward.org/practice/dsa/bubble-sort",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/sorting/bubble-sort-algorithm",
    "solKind": "Written solution",
    "hint": "Adjacent swaps bubble the largest to the end each pass"
   }
  ]
 },
 "insertion-sort": {
  "problems": [
   {
    "t": "Insertion Sorting",
    "s": "insertion-sorting",
    "url": "https://takeuforward.org/practice/dsa/insertion-sorting",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/sorting/insertion-sort-algorithm",
    "solKind": "Written solution",
    "hint": "Insert each element into the sorted front part"
   }
  ]
 },
 "merge-sort": {
  "problems": [
   {
    "t": "Merge Sorting",
    "s": "merge-sorting",
    "url": "https://takeuforward.org/practice/dsa/merge-sorting",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/sorting/merge-sort-algorithm",
    "solKind": "Written solution",
    "hint": "Divide, sort halves, merge in order"
   },
   {
    "t": "Sort LL",
    "s": "sort-ll",
    "url": "https://takeuforward.org/practice/dsa/sort-ll",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/linked-lists/sort-a-linked-list-using-merge-sort",
    "solKind": "Written solution",
    "hint": "Merge sort adapted to a linked list",
    "c": "Hard"
   }
  ]
 },
 "quick-sort": {
  "problems": [
   {
    "t": "Quick Sorting",
    "s": "quick-sorting",
    "url": "https://takeuforward.org/practice/dsa/quick-sorting",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/sorting/quick-sort-algorithm",
    "solKind": "Written solution",
    "hint": "Partition around a pivot, recurse on both sides"
   },
   {
    "t": "Sort an array of 0's 1's and 2's",
    "s": "sort-an-array-of-0's-1's-and-2's",
    "url": "https://takeuforward.org/practice/dsa/sort-an-array-of-0's-1's-and-2's",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/arrays/sort-array-0s-1s-2s",
    "solKind": "Written solution",
    "hint": "Dutch-flag partition in one pass",
    "c": "Medium"
   }
  ]
 },
 "merge-intervals": {
  "problems": [
   {
    "t": "Merge Intervals",
    "s": "merge-intervals",
    "url": "https://takeuforward.org/practice/dsa/merge-intervals",
    "sol": "https://takeuforward.org/practice/dsa/merge-intervals",
    "solKind": "Solutions on problem page",
    "hint": "Sort by start, extend or push new"
   },
   {
    "t": "Insert Interval",
    "s": "insert-interval",
    "url": "https://takeuforward.org/practice/dsa/insert-interval",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/arrays/insert-interval",
    "solKind": "Written solution",
    "hint": "Merge one new interval into a sorted list"
   }
  ]
 },
 "meeting-rooms": {
  "problems": [
   {
    "t": "N meetings in one room",
    "s": "n-meetings-in-one-room",
    "url": "https://takeuforward.org/practice/dsa/n-meetings-in-one-room",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/greedy/n-meetings-in-one-room",
    "solKind": "Written solution",
    "hint": "Greedy by earliest finishing time"
   },
   {
    "t": "Minimum number of platforms required for a railway",
    "s": "minimum-number-of-platforms-required-for-a-railway",
    "url": "https://takeuforward.org/practice/dsa/minimum-number-of-platforms-required-for-a-railway",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/greedy/minimum-platforms-required-for-a-railway-station",
    "solKind": "Written solution",
    "hint": "Sweep line: arrivals vs departures"
   },
   {
    "t": "Job sequencing Problem",
    "s": "job-sequencing-problem",
    "url": "https://takeuforward.org/practice/dsa/job-sequencing-problem",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/greedy/job-sequencing-problem",
    "solKind": "Written solution",
    "hint": "Schedule jobs before deadlines for max profit"
   }
  ]
 },
 "backtracking-basics": {
  "problems": [
   {
    "t": "Generate Parentheses",
    "s": "generate-parentheses",
    "url": "https://takeuforward.org/practice/dsa/generate-parentheses",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/recursion-and-backtracking/generate-parentheses",
    "solKind": "Written solution",
    "hint": "Choose '(' or ')' with balance rules — backtrack template"
   },
   {
    "t": "Palindrome partitioning",
    "s": "palindrome-partitioning",
    "url": "https://takeuforward.org/practice/dsa/palindrome-partitioning",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/recursion-and-backtracking/palindromic-partitioning",
    "solKind": "Written solution",
    "hint": "Choose cut points, backtrack, check palindrome",
    "c": "Hard"
   }
  ]
 },
 "subsets": {
  "problems": [
   {
    "t": "Subsets I",
    "s": "subsets-i",
    "url": "https://takeuforward.org/practice/dsa/subsets-i",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/recursion-and-backtracking/subsets-i",
    "solKind": "Written solution",
    "hint": "Include/exclude choice at every element",
    "c": "Medium"
   },
   {
    "t": "Subsets II",
    "s": "subsets-ii",
    "url": "https://takeuforward.org/practice/dsa/subsets-ii",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/recursion-and-backtracking/subsets-ii",
    "solKind": "Written solution",
    "hint": "Duplicates: skip repeated picks at the same level",
    "c": "Medium"
   },
   {
    "t": "Power Set",
    "s": "power-set",
    "url": "https://takeuforward.org/practice/dsa/power-set",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/recursion-and-backtracking/power-set",
    "solKind": "Written solution",
    "hint": "All subsets via bitmask (2^n)"
   }
  ]
 },
 "permutations": {
  "problems": [
   {
    "t": "Permutations of a String",
    "s": "permutations-of-a-string",
    "url": "https://takeuforward.org/practice/dsa/permutations-of-a-string",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/recursion-and-backtracking/permutations-of-a-string",
    "solKind": "Written solution",
    "hint": "Pick, recurse on the rest, unpick — every ordering of the string"
   },
   {
    "t": "Permutation Sequence",
    "s": "permutation-sequence",
    "url": "https://takeuforward.org/practice/dsa/permutation-sequence",
    "sol": "https://takeuforward.org/practice/dsa/permutation-sequence",
    "solKind": "Solutions on problem page",
    "hint": "k-th permutation by counting blocks (Hard stretch)"
   }
  ]
 },
 "combinations": {
  "problems": [
   {
    "t": "Combination Sum III",
    "s": "combination-sum-iii",
    "url": "https://takeuforward.org/practice/dsa/combination-sum-iii",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/recursion-and-backtracking/combination-sum-iii",
    "solKind": "Written solution",
    "hint": "Choose k numbers that add to the target",
    "c": "Medium"
   }
  ],
  "note": "Striver covers combinations mainly through Combination Sum III."
 },
 "combination-sum": {
  "problems": [
   {
    "t": "Combination Sum",
    "s": "combination-sum",
    "url": "https://takeuforward.org/practice/dsa/combination-sum",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/recursion-and-backtracking/combination-sum",
    "solKind": "Written solution",
    "hint": "Candidates reusable, build to the target",
    "c": "Medium"
   },
   {
    "t": "Combination Sum II",
    "s": "combination-sum-ii",
    "url": "https://takeuforward.org/practice/dsa/combination-sum-ii",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/recursion-and-backtracking/combination-sum-ii",
    "solKind": "Written solution",
    "hint": "Each candidate once, no duplicate combinations",
    "c": "Medium"
   }
  ]
 },
 "word-search": {
  "problems": [
   {
    "t": "Word Search",
    "s": "word-search",
    "url": "https://takeuforward.org/practice/dsa/word-search",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/recursion-and-backtracking/word-search",
    "solKind": "Written solution",
    "hint": "DFS on the grid with backtracking",
    "c": "Hard"
   },
   {
    "t": "Rat in a Maze",
    "s": "rat-in-a-maze",
    "url": "https://takeuforward.org/practice/dsa/rat-in-a-maze",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/recursion-and-backtracking/rat-in-a-maze",
    "solKind": "Written solution",
    "hint": "Grid path search with blocked cells",
    "c": "Hard"
   }
  ]
 },
 "singly-linked-list": {
  "problems": [
   {
    "t": "Traversal in Linked List",
    "s": "traversal-in-linked-list",
    "url": "https://takeuforward.org/practice/dsa/traversal-in-linked-list",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/linked-lists/traversal-in-a-singly-linked-list",
    "solKind": "Written solution",
    "hint": "Walk node to node printing values"
   },
   {
    "t": "Insertion at the head of Linked List",
    "s": "insertion-at-the-head-of-ll",
    "url": "https://takeuforward.org/practice/dsa/insertion-at-the-head-of-ll",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/linked-lists/insert-a-node-at-the-beginning-of-a-singly-linked-list",
    "solKind": "Written solution",
    "hint": "New node points to the old head"
   },
   {
    "t": "Deletion of the head of LL",
    "s": "deletion-of-the-head-of-ll",
    "url": "https://takeuforward.org/practice/dsa/deletion-of-the-head-of-ll",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/linked-lists/delete-head-of-a-singly-linked-list",
    "solKind": "Written solution",
    "hint": "Move head to the next node"
   }
  ]
 },
 "doubly-linked-list": {
  "problems": [
   {
    "t": "Convert Array to Doubly Linked List",
    "s": "convert-array-to-dll",
    "url": "https://takeuforward.org/practice/dsa/convert-array-to-dll",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/linked-lists/convert-an-array-to-a-doubly-linked-list",
    "solKind": "Written solution",
    "hint": "Build prev/next links from an array"
   },
   {
    "t": "Insert node before head in Doubly Linked List",
    "s": "insert-node-before-head-in-dll",
    "url": "https://takeuforward.org/practice/dsa/insert-node-before-head-in-dll",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/linked-lists/insert-node-before-head-in-doubly-linked-list",
    "solKind": "Written solution",
    "hint": "Insert at the front fixing both links"
   },
   {
    "t": "Delete head of Doubly Linked List",
    "s": "delete-head-of-dll",
    "url": "https://takeuforward.org/practice/dsa/delete-head-of-dll",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/linked-lists/delete-head-of-doubly-linked-list",
    "solKind": "Written solution",
    "hint": "Remove head and fix the new head's prev"
   }
  ]
 },
 "list-reverse": {
  "problems": [
   {
    "t": "Reverse a LL",
    "s": "reverse-a-ll",
    "url": "https://takeuforward.org/practice/dsa/reverse-a-ll",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/linked-lists/reverse-a-singly-linked-list",
    "solKind": "Written solution",
    "hint": "Iterative prev/current reversal (then recursive)"
   },
   {
    "t": "Reverse LL in group of given size K",
    "s": "reverse-ll-in-group-of-given-size-k",
    "url": "https://takeuforward.org/practice/dsa/reverse-ll-in-group-of-given-size-k",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/linked-lists/reverse-linked-list-k-groups",
    "solKind": "Written solution",
    "hint": "Reverse chunk by chunk (Hard)",
    "c": "Hard"
   }
  ]
 },
 "list-middle": {
  "problems": [
   {
    "t": "Find Middle of Linked List",
    "s": "find-middle-of-linked-list",
    "url": "https://takeuforward.org/practice/dsa/find-middle-of-linked-list",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/linked-lists/find-middle-of-linked-list",
    "solKind": "Written solution",
    "hint": "Slow/fast pointers meet in the middle",
    "c": "Medium"
   },
   {
    "t": "Delete the middle node in LL",
    "s": "delete-the-middle-node-in-ll",
    "url": "https://takeuforward.org/practice/dsa/delete-the-middle-node-in-ll",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/linked-lists/delete-the-middle-node-of-a-linked-list",
    "solKind": "Written solution",
    "hint": "Find middle, then splice it out",
    "c": "Medium"
   }
  ]
 },
 "cycle-detection": {
  "problems": [
   {
    "t": "Detect a loop in LL",
    "s": "detect-a-loop-in-ll",
    "url": "https://takeuforward.org/practice/dsa/detect-a-loop-in-ll",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/linked-lists/detect-cycle-linked-list",
    "solKind": "Written solution",
    "hint": "Floyd's tortoise and hare",
    "c": "Medium"
   },
   {
    "t": "Find the starting point in LL",
    "s": "find-the-starting-point-in-ll",
    "url": "https://takeuforward.org/practice/dsa/find-the-starting-point-in-ll",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/linked-lists/find-start-of-cycle-linked-list",
    "solKind": "Written solution",
    "hint": "After meeting, restart one pointer to find the loop start",
    "c": "Medium"
   },
   {
    "t": "Length of loop in LL",
    "s": "length-of-loop-in-ll",
    "url": "https://takeuforward.org/practice/dsa/length-of-loop-in-ll",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/linked-lists/length-of-cycle-linked-list",
    "solKind": "Written solution",
    "hint": "Count nodes in the cycle once detected",
    "c": "Medium"
   }
  ]
 },
 "merge-sorted-lists": {
  "problems": [
   {
    "t": "Merge two Sorted Lists",
    "s": "merge-sorted-lists-",
    "url": "https://takeuforward.org/practice/dsa/merge-sorted-lists-",
    "sol": "https://takeuforward.org/practice/dsa/merge-sorted-lists-",
    "solKind": "Solutions on problem page",
    "hint": "Two-pointer merge of sorted lists",
    "c": "Hard"
   },
   {
    "t": "Segregate odd and even nodes in Linked List",
    "s": "segregate-odd-and-even-nodes-in-ll",
    "url": "https://takeuforward.org/practice/dsa/segregate-odd-and-even-nodes-in-ll",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/linked-lists/segregate-odd-and-even-nodes-in-linked-list",
    "solKind": "Written solution",
    "hint": "Rewire into odd group then even group"
   }
  ]
 },
 "longest-substring": {
  "problems": [
   {
    "t": "Longest Substring Without Repeating Characters",
    "s": "longest-substring-without-repeating-characters",
    "url": "https://takeuforward.org/practice/dsa/longest-substring-without-repeating-characters",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/sliding-window-and-two-pointers/longest-substring-without-repeating-characters",
    "solKind": "Written solution",
    "hint": "Window + last-seen positions"
   },
   {
    "t": "Longest Substring With At Most K Distinct Characters",
    "s": "longest-substring-with-at-most-k-distinct-characters",
    "url": "https://takeuforward.org/practice/dsa/longest-substring-with-at-most-k-distinct-characters",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/sliding-window-and-two-pointers/longest-substring-with-at-most-k-distinct-characters",
    "solKind": "Written solution",
    "hint": "Window with at most K distinct characters"
   }
  ]
 },
 "subarray-sum-k": {
  "problems": [
   {
    "t": "Count subarrays with given sum",
    "s": "count-subarrays-with-given-sum",
    "url": "https://takeuforward.org/practice/dsa/count-subarrays-with-given-sum",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/sliding-window-and-two-pointers/count-subarrays-with-given-sum",
    "solKind": "Written solution",
    "hint": "Prefix sums + hash map counting"
   },
   {
    "t": "Longest subarray with sum K",
    "s": "longest-subarray-with-sum-k",
    "url": "https://takeuforward.org/practice/dsa/longest-subarray-with-sum-k",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/sliding-window-and-two-pointers/longest-subarray-with-sum-k",
    "solKind": "Written solution",
    "hint": "Longest length with sum K (prefix map)"
   }
  ]
 },
 "prefix-sum-map": {
  "problems": [
   {
    "t": "Count subarrays with given xor K",
    "s": "count-subarrays-with-given-xor-k",
    "url": "https://takeuforward.org/practice/dsa/count-subarrays-with-given-xor-k",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/sliding-window-and-two-pointers/count-subarrays-with-a-given-xor-k",
    "solKind": "Written solution",
    "hint": "Prefix XOR counts: equal prefixes make the xor K"
   }
  ],
  "note": "One flagship in the sheet — the prefix-XOR counting problem."
 },
 "stack-operations": {
  "problems": [
   {
    "t": "Implement Stack using Arrays",
    "s": "implement-stack-using-arrays",
    "url": "https://takeuforward.org/practice/dsa/implement-stack-using-arrays",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/stacks-and-queues/implement-a-stack-using-an-array",
    "solKind": "Written solution",
    "hint": "Array-backed push/pop/peek with a top marker"
   },
   {
    "t": "Implement stack using Linkedlist",
    "s": "implement-stack-using-linkedlist",
    "url": "https://takeuforward.org/practice/dsa/implement-stack-using-linkedlist",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/linked-lists/implement-a-stack-using-a-linked-list",
    "solKind": "Written solution",
    "hint": "Stack nodes linked top-to-bottom"
   }
  ]
 },
 "balanced-parentheses": {
  "problems": [
   {
    "t": "Balanced Parentheses",
    "s": "balanced-paranthesis",
    "url": "https://takeuforward.org/practice/dsa/balanced-paranthesis",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/stacks-and-queues/check-balanced-parentheses-using-a-stack",
    "solKind": "Written solution",
    "hint": "Stack matching open/close pairs"
   },
   {
    "t": "Valid Parenthesis Checker",
    "s": "valid-paranthesis-checker",
    "url": "https://takeuforward.org/practice/dsa/valid-paranthesis-checker",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/greedy/valid-parenthesis-checker",
    "solKind": "Written solution",
    "hint": "Validate bracket sequences with a stack",
    "c": "Hard"
   }
  ]
 },
 "monotonic-stack": {
  "problems": [
   {
    "t": "Stock span problem",
    "s": "stock-span-problem",
    "url": "https://takeuforward.org/practice/dsa/stock-span-problem",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/stacks-and-queues/stock-span-problem",
    "solKind": "Written solution",
    "hint": "Previous greater element with a monotonic stack"
   },
   {
    "t": "Sum of Subarray Minimums",
    "s": "sum-of-subarray-minimums",
    "url": "https://takeuforward.org/practice/dsa/sum-of-subarray-minimums",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/sliding-window-and-two-pointers/sum-of-subarray-minimums",
    "solKind": "Written solution",
    "hint": "Contribution of each element as minimum (Hard)"
   }
  ]
 },
 "next-greater-element": {
  "problems": [
   {
    "t": "Next Greater Element",
    "s": "next-greater-element",
    "url": "https://takeuforward.org/practice/dsa/next-greater-element",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/stacks-and-queues/next-greater-element",
    "solKind": "Written solution",
    "hint": "Decreasing stack waits for a warmer/larger value"
   },
   {
    "t": "Next Greater Element - 2",
    "s": "next-greater-element---2",
    "url": "https://takeuforward.org/practice/dsa/next-greater-element---2",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/stacks-and-queues/next-greater-element-ii-circular-array",
    "solKind": "Written solution",
    "hint": "Circular array: traverse twice"
   }
  ]
 },
 "queue-operations": {
  "problems": [
   {
    "t": "Implement Queue using Arrays",
    "s": "implement-queue-using-arrays",
    "url": "https://takeuforward.org/practice/dsa/implement-queue-using-arrays",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/stacks-and-queues/implement-a-queue-using-an-array",
    "solKind": "Written solution",
    "hint": "Array queue with front/rear markers"
   },
   {
    "t": "Implement queue using Linkedlist",
    "s": "implement-queue-using-linkedlist",
    "url": "https://takeuforward.org/practice/dsa/implement-queue-using-linkedlist",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/implement-queue-using-linkedlist",
    "solKind": "Written solution",
    "hint": "Queue nodes linked front-to-rear"
   }
  ]
 },
 "deque-operations": {
  "problems": [
   {
    "t": "Sliding Window Maximum",
    "s": "sliding-window-maximum",
    "url": "https://takeuforward.org/practice/dsa/sliding-window-maximum",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/stacks-and-queues/sliding-window-maximum",
    "solKind": "Written solution",
    "hint": "Monotonic deque keeps window candidates in order (Hard)"
   }
  ],
  "note": "The deque's flagship application is the next lesson — Sliding Window Maximum."
 },
 "sliding-window-max": {
  "problems": [
   {
    "t": "Sliding Window Maximum",
    "s": "sliding-window-maximum",
    "url": "https://takeuforward.org/practice/dsa/sliding-window-maximum",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/stacks-and-queues/sliding-window-maximum",
    "solKind": "Written solution",
    "hint": "Monotonic deque: decreasing candidates, front is the max"
   }
  ]
 },
 "binary-tree-traversals": {
  "problems": [
   {
    "t": "Inorder Traversal",
    "s": "inorder-traversal",
    "url": "https://takeuforward.org/practice/dsa/inorder-traversal",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/trees/inorder-traversal-in-binary-trees",
    "solKind": "Written solution",
    "hint": "Left, root, right"
   },
   {
    "t": "Preorder Traversal",
    "s": "preorder-traversal",
    "url": "https://takeuforward.org/practice/dsa/preorder-traversal",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/trees/preorder-traversal-in-binary-trees",
    "solKind": "Written solution",
    "hint": "Root, left, right"
   },
   {
    "t": "Postorder Traversal",
    "s": "postorder-traversal",
    "url": "https://takeuforward.org/practice/dsa/postorder-traversal",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/trees/postorder-traversal-in-binary-trees",
    "solKind": "Written solution",
    "hint": "Left, right, root"
   }
  ]
 },
 "level-order": {
  "problems": [
   {
    "t": "Level Order Traversal",
    "s": "level-order-traversal",
    "url": "https://takeuforward.org/practice/dsa/level-order-traversal",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/trees/binary-tree-level-order-traversal",
    "solKind": "Written solution",
    "hint": "Queue-based BFS, level by level"
   },
   {
    "t": "Zig Zag or Spiral Traversal",
    "s": "zig-zag-or-spiral-traversal",
    "url": "https://takeuforward.org/practice/dsa/zig-zag-or-spiral-traversal",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/trees/zig-zag-or-spiral-traversal",
    "solKind": "Written solution",
    "hint": "Zigzag level order: direction flips per level"
   }
  ]
 },
 "tree-height-diameter": {
  "problems": [
   {
    "t": "Maximum Depth in BT",
    "s": "maximum-depth-in-bt",
    "url": "https://takeuforward.org/practice/dsa/maximum-depth-in-bt",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/trees/maximum-depth-in-binary-tree",
    "solKind": "Written solution",
    "hint": "Height by recursion: 1 + max of children",
    "c": "Medium"
   },
   {
    "t": "Diameter of Binary Tree",
    "s": "diameter-of-binary-tree",
    "url": "https://takeuforward.org/practice/dsa/diameter-of-binary-tree",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/trees/diameter-of-a-binary-tree",
    "solKind": "Written solution",
    "hint": "Two child heights added at each node",
    "c": "Medium"
   }
  ]
 },
 "tree-balance": {
  "problems": [
   {
    "t": "Check for balanced binary tree",
    "s": "check-for-balanced-binary-tree",
    "url": "https://takeuforward.org/practice/dsa/check-for-balanced-binary-tree",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/trees/check-if-a-binary-tree-is-height-balanced",
    "solKind": "Written solution",
    "hint": "Heights differ by at most 1 everywhere",
    "c": "Medium"
   },
   {
    "t": "Check if two trees are identical or not",
    "s": "check-if-two-trees-are-identical-or-not",
    "url": "https://takeuforward.org/practice/dsa/check-if-two-trees-are-identical-or-not",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/trees/check-identical-binary-trees",
    "solKind": "Written solution",
    "hint": "Match both trees node by node",
    "c": "Medium"
   }
  ]
 },
 "lca": {
  "problems": [
   {
    "t": "Lowest Common Ancestor in BT",
    "s": "lca-in-bt",
    "url": "https://takeuforward.org/practice/dsa/lca-in-bt",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/trees/lowest-common-ancestor-in-a-binary-tree",
    "solKind": "Written solution",
    "hint": "Both-sides-found recursion for the lowest common ancestor"
   },
   {
    "t": "LCA in BST",
    "s": "lca-in-bst",
    "url": "https://takeuforward.org/practice/dsa/lca-in-bst",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/binary-search-trees/lowest-common-ancestor-of-a-binary-search-tree",
    "solKind": "Written solution",
    "hint": "BST version stops early using ordering",
    "c": "Medium"
   }
  ]
 },
 "bst-search-insert": {
  "problems": [
   {
    "t": "Search in BST",
    "s": "search-in-bst",
    "url": "https://takeuforward.org/practice/dsa/search-in-bst",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/binary-search-trees/search-in-a-binary-search-tree",
    "solKind": "Written solution",
    "hint": "Walk left or right by value — halves each step"
   },
   {
    "t": "Insert a given node in BST",
    "s": "insert-a-given-node-in-bst",
    "url": "https://takeuforward.org/practice/dsa/insert-a-given-node-in-bst",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/binary-search-trees/insert-into-a-binary-search-tree",
    "solKind": "Written solution",
    "hint": "Descend to the empty spot and attach",
    "c": "Medium"
   },
   {
    "t": "Delete a node in BST",
    "s": "delete-a-node-in-bst",
    "url": "https://takeuforward.org/practice/dsa/delete-a-node-in-bst",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/binary-search-trees/delete-node-in-a-bst",
    "solKind": "Written solution",
    "hint": "Delete with inorder successor replacement",
    "c": "Medium"
   }
  ]
 },
 "bst-validate": {
  "problems": [
   {
    "t": "Check if a tree is a BST or not",
    "s": "check-if-a-tree-is-a-bst-or-not",
    "url": "https://takeuforward.org/practice/dsa/check-if-a-tree-is-a-bst-or-not",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/binary-search-trees/validate-binary-search-tree",
    "solKind": "Written solution",
    "hint": "Carry the allowed (min, max) range down",
    "c": "Medium"
   },
   {
    "t": "Correct BST with two nodes swapped",
    "s": "correct-bst-with-two-nodes-swapped",
    "url": "https://takeuforward.org/practice/dsa/correct-bst-with-two-nodes-swapped",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/binary-search-trees/recover-binary-search-tree",
    "solKind": "Written solution",
    "hint": "Inorder violations reveal the swapped pair"
   }
  ]
 },
 "bst-kth-smallest": {
  "problems": [
   {
    "t": "Kth Smallest and Largest element in BST",
    "s": "kth-smallest-and-largest-element-in-bst",
    "url": "https://takeuforward.org/practice/dsa/kth-smallest-and-largest-element-in-bst",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/binary-search-trees/kth-smallest-and-largest-elements-in-a-bst",
    "solKind": "Written solution",
    "hint": "Inorder walk counting visited nodes until k",
    "c": "Medium"
   }
  ],
  "note": "One flagship problem — every kth-in-order technique flows through it."
 },
 "min-heap": {
  "problems": [
   {
    "t": "Implement Min Heap",
    "s": "implement-min-heap",
    "url": "https://takeuforward.org/practice/dsa/implement-min-heap",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/heaps-and-priority-queues/implement-min-heap",
    "solKind": "Written solution",
    "hint": "Heapify, insert and extract-min operations"
   },
   {
    "t": "Heapify Algorithm",
    "s": "heapify-algorithm",
    "url": "https://takeuforward.org/practice/dsa/heapify-algorithm",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/heaps-and-priority-queues/heapify-algorithm",
    "solKind": "Written solution",
    "hint": "Sift a value down until heap order holds"
   }
  ]
 },
 "max-heap": {
  "problems": [
   {
    "t": "Implement Max Heap",
    "s": "implement-max-heap",
    "url": "https://takeuforward.org/practice/dsa/implement-max-heap",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/heaps-and-priority-queues/implement-max-heap",
    "solKind": "Written solution",
    "hint": "Largest on top with the same heap operations"
   },
   {
    "t": "Convert Min Heap to Max Heap",
    "s": "convert-min-heap-to-max-heap",
    "url": "https://takeuforward.org/practice/dsa/convert-min-heap-to-max-heap",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/heaps-and-priority-queues/convert-min-heap-to-max-heap",
    "solKind": "Written solution",
    "hint": "Flip the order by heapifying with the opposite comparison"
   }
  ]
 },
 "heap-operations": {
  "problems": [
   {
    "t": "Build heap from a given Array",
    "s": "build-heap-from-a-given-array",
    "url": "https://takeuforward.org/practice/dsa/build-heap-from-a-given-array",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/heaps-and-priority-queues/build-heap-from-a-given-array",
    "solKind": "Written solution",
    "hint": "Heapify bottom-up in O(n)"
   },
   {
    "t": "Check if an array represents a min heap",
    "s": "check-if-an-array-represents-a-min-heap-",
    "url": "https://takeuforward.org/practice/dsa/check-if-an-array-represents-a-min-heap-",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/heaps-and-priority-queues/check-if-an-array-represents-a-min-heap",
    "solKind": "Written solution",
    "hint": "Verify parent <= children at every index"
   }
  ]
 },
 "priority-queue": {
  "problems": [
   {
    "t": "Heap Sort",
    "s": "heap-sort",
    "url": "https://takeuforward.org/practice/dsa/heap-sort",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/heaps-and-priority-queues/heap-sort",
    "solKind": "Written solution",
    "hint": "Sort by repeatedly extracting the max from a heap"
   },
   {
    "t": "K-th Largest element in an array",
    "s": "k-th-largest-element-in-an-array",
    "url": "https://takeuforward.org/practice/dsa/k-th-largest-element-in-an-array",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/arrays/k-th-largest-element-in-an-array",
    "solKind": "Written solution",
    "hint": "Min-heap of size k keeps the current top-k"
   }
  ]
 },
 "kth-largest": {
  "problems": [
   {
    "t": "Kth largest element in a stream of running integers",
    "s": "kth-largest-element-in-a-stream-of-running-integers",
    "url": "https://takeuforward.org/practice/dsa/kth-largest-element-in-a-stream-of-running-integers",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/heaps-and-priority-queues/kth-largest-element-stream",
    "solKind": "Written solution",
    "hint": "Streaming top-k with a size-k min-heap"
   }
  ]
 },
 "merge-sorted-lists-heap": {
  "problems": [
   {
    "t": "Merge K Sorted Lists",
    "s": "merge-k-sorted-lists",
    "url": "https://takeuforward.org/practice/dsa/merge-k-sorted-lists",
    "sol": "https://takeuforward.org/practice/dsa/merge-k-sorted-lists",
    "solKind": "Solutions on problem page",
    "hint": "Min-heap of list heads merges k lists (Hard)"
   }
  ]
 },
 "graph-representation": {
  "problems": [
   {
    "t": "Number of provinces",
    "s": "number-of-provinces",
    "url": "https://takeuforward.org/practice/dsa/number-of-provinces",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/graphs/number-of-provinces",
    "solKind": "Written solution",
    "hint": "Adjacency traversal: count connected groups (provinces)"
   }
  ],
  "note": "Striver teaches representation (adjacency list) inside the traversal chapter — this problem builds and walks the graph."
 },
 "bfs": {
  "problems": [
   {
    "t": "Rotten Oranges",
    "s": "rotten-oranges",
    "url": "https://takeuforward.org/practice/dsa/rotten-oranges",
    "sol": "https://takeuforward.org/practice/dsa/rotten-oranges",
    "solKind": "Solutions on problem page",
    "hint": "Multi-source BFS levels = minutes to rot all"
   },
   {
    "t": "Distance of nearest cell having one",
    "s": "distance-of-nearest-cell-having-one",
    "url": "https://takeuforward.org/practice/dsa/distance-of-nearest-cell-having-one",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/multi-dimensional-arrays/distance-of-the-nearest-cell-having-1-in-a-binary-matrix",
    "solKind": "Written solution",
    "hint": "Multi-source BFS from every 1 cell"
   }
  ]
 },
 "dfs": {
  "problems": [
   {
    "t": "Flood fill algorithm",
    "s": "flood-fill-algorithm",
    "url": "https://takeuforward.org/practice/dsa/flood-fill-algorithm",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/graphs/flood-fill-algorithm",
    "solKind": "Written solution",
    "hint": "DFS recolours one connected region"
   },
   {
    "t": "Surrounded Regions",
    "s": "surrounded-regions",
    "url": "https://takeuforward.org/practice/dsa/surrounded-regions",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/graphs/surrounded-regions",
    "solKind": "Written solution",
    "hint": "DFS from the border marks the safe region"
   }
  ]
 },
 "number-of-islands": {
  "problems": [
   {
    "t": "Number of islands",
    "s": "number-of-islands",
    "url": "https://takeuforward.org/practice/dsa/number-of-islands",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/graphs/number-of-islands",
    "solKind": "Written solution",
    "hint": "Sink each island with DFS/BFS, count the sinks"
   },
   {
    "t": "Number of enclaves",
    "s": "number-of-enclaves",
    "url": "https://takeuforward.org/practice/dsa/number-of-enclaves",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/graphs/number-of-enclaves",
    "solKind": "Written solution",
    "hint": "Islands not touching the border (count cells)"
   }
  ]
 },
 "connected-components": {
  "problems": [
   {
    "t": "Connected Components",
    "s": "connected-components",
    "url": "https://takeuforward.org/practice/dsa/connected-components",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/graphs/connected-components",
    "solKind": "Written solution",
    "hint": "Label every component with DFS/BFS"
   },
   {
    "t": "Number of distinct islands",
    "s": "number-of-distinct-islands",
    "url": "https://takeuforward.org/practice/dsa/number-of-distinct-islands",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/graphs/number-of-distinct-islands",
    "solKind": "Written solution",
    "hint": "Count distinct island shapes"
   }
  ]
 },
 "cycle-detection-graph": {
  "problems": [
   {
    "t": "Detect a cycle in an undirected graph",
    "s": "detect-a-cycle-in-an-undirected-graph",
    "url": "https://takeuforward.org/practice/dsa/detect-a-cycle-in-an-undirected-graph",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/graphs/detect-a-cycle-in-an-undirected-graph",
    "solKind": "Written solution",
    "hint": "DFS parent tracking finds a back edge"
   },
   {
    "t": "Detect a cycle in a directed graph",
    "s": "detect-a-cycle-in-a-directed-graph",
    "url": "https://takeuforward.org/practice/dsa/detect-a-cycle-in-a-directed-graph",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/graphs/detect-a-cycle-in-a-directed-graph",
    "solKind": "Written solution",
    "hint": "Three-colour DFS detects directed cycles"
   },
   {
    "t": "Bipartite graph",
    "s": "bipartite-graph",
    "url": "https://takeuforward.org/practice/dsa/bipartite-graph",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/graphs/bipartite-graph",
    "solKind": "Written solution",
    "hint": "2-colouring conflicts reveal odd cycles"
   }
  ]
 },
 "topological-sort": {
  "problems": [
   {
    "t": "Topological sort or Kahn's algorithm",
    "s": "topological-sort-or-kahns-algorithm",
    "url": "https://takeuforward.org/practice/dsa/topological-sort-or-kahns-algorithm",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/graphs/topological-sort-kahns-algorithm",
    "solKind": "Written solution",
    "hint": "Kahn's BFS: indegree-zero first, remove, repeat"
   },
   {
    "t": "Shortest path in DAG",
    "s": "shortest-path-in-dag",
    "url": "https://takeuforward.org/practice/dsa/shortest-path-in-dag",
    "sol": "https://takeuforward.org/practice/dsa/shortest-path-in-dag",
    "solKind": "Solutions on problem page",
    "hint": "Topological order gives shortest paths in a DAG",
    "c": "Hard"
   }
  ]
 },
 "course-schedule": {
  "problems": [
   {
    "t": "Course Schedule I",
    "s": "course-schedule-i",
    "url": "https://takeuforward.org/practice/dsa/course-schedule-i",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/graphs/course-schedule-i",
    "solKind": "Written solution",
    "hint": "Cycle in prerequisites = impossible (can finish?)",
    "c": "Hard"
   },
   {
    "t": "Course Schedule II",
    "s": "course-schedule-ii",
    "url": "https://takeuforward.org/practice/dsa/course-schedule-ii",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/graphs/course-schedule-ii",
    "solKind": "Written solution",
    "hint": "Topological order is the course order itself",
    "c": "Hard"
   }
  ]
 },
 "dijkstra": {
  "problems": [
   {
    "t": "Dijkstra's algorithm",
    "s": "dijkstra's-algorithm",
    "url": "https://takeuforward.org/practice/dsa/dijkstra's-algorithm",
    "sol": "https://takeuforward.org/practice/dsa/dijkstra's-algorithm",
    "solKind": "Solutions on problem page",
    "hint": "Closest unsettled node next, via priority queue"
   },
   {
    "t": "Path with minimum effort",
    "s": "path-with-minimum-effort",
    "url": "https://takeuforward.org/practice/dsa/path-with-minimum-effort",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/graphs/path-with-minimum-effort",
    "solKind": "Written solution",
    "hint": "Dijkstra where cost is the max edge on the path"
   },
   {
    "t": "Cheapest flight within K stops",
    "s": "cheapest-flight-within-k-stops",
    "url": "https://takeuforward.org/practice/dsa/cheapest-flight-within-k-stops",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/graphs/cheapest-flights-within-k-stops",
    "solKind": "Written solution",
    "hint": "Relax edges within a stop limit (Bellman-Ford shape)"
   }
  ]
 },
 "bellman-ford": {
  "problems": [
   {
    "t": "Bellman ford algorithm",
    "s": "bellman-ford-algorithm",
    "url": "https://takeuforward.org/practice/dsa/bellman-ford-algorithm",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/graphs/bellman-ford-algorithm",
    "solKind": "Written solution",
    "hint": "Relax every edge V−1 times; negatives tolerated"
   }
  ],
  "note": "One flagship — the sheet's Bellman-Ford problem itself (Cheapest Flights is in the Dijkstra lesson)."
 },
 "disjoint-sets": {
  "problems": [
   {
    "t": "Disjoint Set",
    "s": "disjoint-set-",
    "url": "https://takeuforward.org/practice/dsa/disjoint-set-",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/graphs/disjoint-set-union",
    "solKind": "Written solution",
    "hint": "Union-find with union by rank and path compression"
   },
   {
    "t": "Accounts merge",
    "s": "accounts-merge",
    "url": "https://takeuforward.org/practice/dsa/accounts-merge",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/graphs/accounts-merge",
    "solKind": "Written solution",
    "hint": "DSU groups emails under one person",
    "c": "Hard"
   },
   {
    "t": "Number of operations to make network connected",
    "s": "number-of-operations-to-make-network-connected",
    "url": "https://takeuforward.org/practice/dsa/number-of-operations-to-make-network-connected",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/graphs/number-of-operations-to-make-network-connected",
    "solKind": "Written solution",
    "hint": "Count components; extra cables must connect them",
    "c": "Hard"
   }
  ]
 },
 "mst": {
  "problems": [
   {
    "t": "Find the MST weight",
    "s": "find-the-mst-weight",
    "url": "https://takeuforward.org/practice/dsa/find-the-mst-weight",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/graphs/find-the-mst-weight",
    "solKind": "Written solution",
    "hint": "MST weight via Kruskal/Prim thinking (DSU engine in the DSU lesson)"
   }
  ],
  "note": "One flagship problem in the sheet — solve it both ways (Kruskal + Prim) in the lesson code."
 },
 "greedy-choice": {
  "problems": [
   {
    "t": "Assign Cookies",
    "s": "assign-cookies",
    "url": "https://takeuforward.org/practice/dsa/assign-cookies",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/greedy/assign-cookies",
    "solKind": "Written solution",
    "hint": "Sort both sides, greedily match smallest sufficient cookie",
    "c": "Easy"
   },
   {
    "t": "Jump Game - I",
    "s": "jump-game---i",
    "url": "https://takeuforward.org/practice/dsa/jump-game---i",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/greedy/jump-game",
    "solKind": "Written solution",
    "hint": "Greedy furthest-reach covers the array",
    "c": "Easy"
   },
   {
    "t": "Lemonade Change",
    "s": "lemonade-change",
    "url": "https://takeuforward.org/practice/dsa/lemonade-change",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/greedy/lemonade-change",
    "solKind": "Written solution",
    "hint": "Greedy change-making with limited bills",
    "c": "Easy"
   }
  ]
 },
 "interval-scheduling": {
  "problems": [
   {
    "t": "Non-overlapping Intervals",
    "s": "non-overlapping-intervals",
    "url": "https://takeuforward.org/practice/dsa/non-overlapping-intervals",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/arrays/non-overlapping-intervals",
    "solKind": "Written solution",
    "hint": "Greedy by earliest finishing time"
   },
   {
    "t": "N meetings in one room",
    "s": "n-meetings-in-one-room",
    "url": "https://takeuforward.org/practice/dsa/n-meetings-in-one-room",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/greedy/n-meetings-in-one-room",
    "solKind": "Written solution",
    "hint": "Maximum meetings in one room"
   },
   {
    "t": "Shortest Job First",
    "s": "shortest-job-first",
    "url": "https://takeuforward.org/practice/dsa/shortest-job-first",
    "sol": "https://youtu.be/3-QbX1iDbXs?si=IH8QZUblr01F7UoQ",
    "solKind": "Video solution",
    "hint": "Shortest job first minimizes waiting (scheduling order)"
   }
  ]
 },
 "dp-basics": {
  "problems": [
   {
    "t": "Frog Jump",
    "s": "frog-jump",
    "url": "https://takeuforward.org/practice/dsa/frog-jump",
    "sol": "https://takeuforward.org/practice/dsa/frog-jump",
    "solKind": "Solutions on problem page",
    "hint": "First DP problem: min cost to reach the last stone"
   }
  ],
  "note": "Striver's first DP problem — the overlapping-subproblems idea in its simplest form."
 },
 "memoization": {
  "problems": [
   {
    "t": "Frog jump with K distances",
    "s": "frog-jump-with-k-distances",
    "url": "https://takeuforward.org/practice/dsa/frog-jump-with-k-distances",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/dynamic-programming/frog-jump-with-k-distances",
    "solKind": "Written solution",
    "hint": "Recursion + cache over (position) states"
   },
   {
    "t": "Edit distance",
    "s": "edit-distance",
    "url": "https://takeuforward.org/practice/dsa/edit-distance",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/dynamic-programming/edit-distance",
    "solKind": "Written solution",
    "hint": "Recursive subproblems + cache on string pairs"
   }
  ]
 },
 "tabulation": {
  "problems": [
   {
    "t": "Ninja's training",
    "s": "ninja's-training",
    "url": "https://takeuforward.org/practice/dsa/ninja's-training",
    "sol": "https://takeuforward.org/practice/dsa/ninja's-training",
    "solKind": "Solutions on problem page",
    "hint": "Bottom-up table over days and activities"
   },
   {
    "t": "Cherry pickup II",
    "s": "cherry-pickup-ii",
    "url": "https://takeuforward.org/practice/dsa/cherry-pickup-ii",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/dynamic-programming/cherry-pickup-ii",
    "solKind": "Written solution",
    "hint": "Table DP over two walkers on a grid"
   }
  ]
 },
 "space-optimization": {
  "problems": [
   {
    "t": "Minimum Falling Path Sum",
    "s": "minimum-falling-path-sum",
    "url": "https://takeuforward.org/practice/dsa/minimum-falling-path-sum",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/dynamic-programming/minimum-falling-path-sum",
    "solKind": "Written solution",
    "hint": "Grid DP keeping only the previous row"
   },
   {
    "t": "Maximum sum of non adjacent elements",
    "s": "maximum-sum-of-non-adjacent-elements",
    "url": "https://takeuforward.org/practice/dsa/maximum-sum-of-non-adjacent-elements",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/dynamic-programming/maximum-sum-of-non-adjacent-elements",
    "solKind": "Written solution",
    "hint": "House-robber DP with two rolling values"
   }
  ]
 },
 "climbing-stairs": {
  "problems": [
   {
    "t": "Climbing stairs",
    "s": "climbing-stairs",
    "url": "https://takeuforward.org/practice/dsa/climbing-stairs",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/dynamic-programming/climbing-stairs",
    "solKind": "Written solution",
    "hint": "ways(n) = ways(n−1) + ways(n−2)"
   }
  ]
 },
 "house-robber": {
  "problems": [
   {
    "t": "House robber",
    "s": "house-robber",
    "url": "https://takeuforward.org/practice/dsa/house-robber",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/dynamic-programming/house-robber",
    "solKind": "Written solution",
    "hint": "Rob or skip: keep two rolling bests"
   }
  ]
 },
 "coin-change": {
  "problems": [
   {
    "t": "Minimum coins",
    "s": "minimum-coins",
    "url": "https://takeuforward.org/practice/dsa/minimum-coins",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/dynamic-programming/minimum-coins",
    "solKind": "Written solution",
    "hint": "Fewest coins for the amount, bottom-up"
   },
   {
    "t": "Coin change II",
    "s": "coin-change-ii",
    "url": "https://takeuforward.org/practice/dsa/coin-change-ii",
    "sol": "https://takeuforward.org/practice/dsa/coin-change-ii",
    "solKind": "Solutions on problem page",
    "hint": "Count combinations (order of coins does not matter)"
   }
  ]
 },
 "grid-dp": {
  "problems": [
   {
    "t": "Grid unique paths",
    "s": "grid-unique-paths",
    "url": "https://takeuforward.org/practice/dsa/grid-unique-paths",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/dynamic-programming/grid-unique-paths",
    "solKind": "Written solution",
    "hint": "Cells = ways from top + left"
   },
   {
    "t": "Unique paths II",
    "s": "unique-paths-ii",
    "url": "https://takeuforward.org/practice/dsa/unique-paths-ii",
    "sol": "https://takeuforward.org/practice/dsa/unique-paths-ii",
    "solKind": "Solutions on problem page",
    "hint": "Blocked cells contribute zero"
   },
   {
    "t": "Triangle",
    "s": "triangle",
    "url": "https://takeuforward.org/practice/dsa/triangle",
    "sol": "https://takeuforward.org/practice/dsa/triangle",
    "solKind": "Solutions on problem page",
    "hint": "Minimum path in the triangle grid"
   }
  ]
 },
 "lcs": {
  "problems": [
   {
    "t": "Longest common subsequence",
    "s": "longest-common-subsequence",
    "url": "https://takeuforward.org/practice/dsa/longest-common-subsequence",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/dynamic-programming/longest-common-subsequence",
    "solKind": "Written solution",
    "hint": "The 2D string DP table"
   },
   {
    "t": "Shortest common supersequence",
    "s": "shortest-common-supersequence",
    "url": "https://takeuforward.org/practice/dsa/shortest-common-supersequence",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/dynamic-programming/shortest-common-supersequence",
    "solKind": "Written solution",
    "hint": "Build the supersequence back from the LCS table"
   }
  ]
 },
 "knapsack": {
  "problems": [
   {
    "t": "0 and 1 Knapsack",
    "s": "0-and-1-knapsack",
    "url": "https://takeuforward.org/practice/dsa/0-and-1-knapsack",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/dynamic-programming/01-knapsack",
    "solKind": "Written solution",
    "hint": "Weight/value table: take or skip each item"
   },
   {
    "t": "Subset sum equals to target",
    "s": "subset-sum-equals-to-target",
    "url": "https://takeuforward.org/practice/dsa/subset-sum-equals-to-target",
    "sol": "https://takeuforward.org/practice/dsa/subset-sum-equals-to-target",
    "solKind": "Solutions on problem page",
    "hint": "Subset-sum knapsack decision"
   },
   {
    "t": "Partition equal subset sum",
    "s": "partition-equal-subset-sum",
    "url": "https://takeuforward.org/practice/dsa/partition-equal-subset-sum",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/dynamic-programming/partition-equal-subset-sum",
    "solKind": "Written solution",
    "hint": "Partition into equal sums — subset-sum in disguise"
   }
  ]
 },
 "lis": {
  "problems": [
   {
    "t": "Longest Increasing Subsequence",
    "s": "longest-increasing-subsequence",
    "url": "https://takeuforward.org/practice/dsa/longest-increasing-subsequence",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/dynamic-programming/longest-increasing-subsequence",
    "solKind": "Written solution",
    "hint": "O(n²) DP, then O(n log n) tails"
   },
   {
    "t": "Number of Longest Increasing Subsequences",
    "s": "number-of-longest-increasing-subsequences",
    "url": "https://takeuforward.org/practice/dsa/number-of-longest-increasing-subsequences",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/dynamic-programming/number-of-longest-increasing-subsequences",
    "solKind": "Written solution",
    "hint": "Count the best sequences too"
   },
   {
    "t": "Longest Bitonic Subsequence",
    "s": "longest-bitonic-subsequence",
    "url": "https://takeuforward.org/practice/dsa/longest-bitonic-subsequence",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/dynamic-programming/longest-bitonic-subsequence",
    "solKind": "Written solution",
    "hint": "LIS from both directions"
   }
  ]
 },
 "trie": {
  "problems": [
   {
    "t": "Trie Implementation and Operations",
    "s": "trie-implementation-and-operations",
    "url": "https://takeuforward.org/practice/dsa/trie-implementation-and-operations",
    "sol": "https://takeuforward.org/practice/dsa/trie-implementation-and-operations",
    "solKind": "Solutions on problem page",
    "hint": "Insert/search/prefix with child maps"
   },
   {
    "t": "Trie Implementation and Advanced Operations",
    "s": "trie-implementation-and-advanced-operations",
    "url": "https://takeuforward.org/practice/dsa/trie-implementation-and-advanced-operations",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/tries/trie-ii-count-words-erase",
    "solKind": "Written solution",
    "hint": "Pattern matching with wildcards on a trie"
   }
  ]
 },
 "segment-tree": {
  "problems": [],
  "note": "Striver's sheet has no segment-tree problem yet — learn it from this lesson, then apply it on LeetCode 307 in the panel above."
 },
 "fenwick-tree": {
  "problems": [
   {
    "t": "Count Inversions",
    "s": "count-inversions",
    "url": "https://takeuforward.org/practice/dsa/count-inversions",
    "sol": "https://takeuforward.org/blogs/data-structure-and-algorithm/sorting/count-inversions-in-an-array-using-merge-sort",
    "solKind": "Written solution",
    "hint": "Fenwick tree is the classic O(n log n) solution taught with this problem",
    "c": "Hard"
   }
  ],
  "note": "No dedicated Fenwick problem in the sheet — Count Inversions is where the BIT shines."
 }
};

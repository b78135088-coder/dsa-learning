/**
 * Shared DSA topic data: tutor notes, simple-words notes, complexities.
 * Extracted from lesson.js so flashcards.js can reuse the SAME data
 * (single source of truth — lessons and flashcards never drift apart).
 */

export const TUTOR_NOTES = {
  'tabulation': {
    why: `Recursion with memoization still pays for function calls and can overflow the stack on big inputs, and sometimes you know the order to compute answers (small to big) in advance. Tabulation removes recursion entirely.`,
    what: `Think of filling an answer sheet left to right: first write the trivial answers (base cases), then compute every bigger answer from smaller ones you already wrote, until you reach the cell you wanted. No calls, no stack — just a loop filling cells.`,
    when: `Use it when subproblems have a clear order (fibonacci-like, knapsack grids, edit distance) and you want predictable memory and time. Interviewers love asking you to convert a recursion into tabulation.`
  },
  'memoization': {
    why: `Plain recursion recomputes the same subproblem thousands of times — naive fibonacci is famously slow. If a problem repeats smaller versions of itself, remembering answers turns exponential work into linear work.`,
    what: `Imagine a helper with a notebook. Before calculating, check the notebook: if the answer is written, copy it instantly. If not, calculate it (recursively, using the same rule) and write it down before returning. That notebook is the cache.`,
    when: `Use top-down DP when the recursion is natural and you only need some subproblems. Recognise it by overlapping subproblems plus optimal substructure in a recursive solution.`
  },
  'frequency-table': {
    why: `Many questions are secretly "how many times does each thing appear" — most frequent element, duplicates, anagrams. Counting by comparing every pair is O(n squared); a map counts in one pass.`,
    what: `Keep a register (hash map) of value to count. Read the array like a tally sheet: every time a value appears, tick its register line. At the end, the register is the frequency table.`,
    when: `Use whenever you need counts, duplicates removed, or most-common answers. It is also the first building block for cache and LRU-style problems.`
  },
  'connected-components': {
    why: `Graphs often split into separate islands — friend groups, networks, regions. You need to count the islands and know which nodes belong together, without counting one island twice.`,
    what: `Pick any unvisited node and flood-fill its whole island with BFS or DFS, marking everything reached. That filled island is one component. Repeat from the next unvisited node. The number of floods you needed is the answer.`,
    when: `Use for counting groups in networks and social graphs, checking whether a graph is connected, and as a subroutine inside other graph problems.`
  },
  'queue-operations': {
    why: `Real systems process things in arrival order — print jobs, requests, BFS layers. A queue guarantees first-in-first-out, so nothing waits unfairly and traversal layers stay correct.`,
    what: `Think of a line at a ticket counter: join at the rear, serve from the front. Enqueue means joining the line, dequeue means the front person is served and leaves, peek means looking at who is first without serving them.`,
    when: `Use a queue (Java ArrayDeque, Python deque, C++ queue) whenever arrival order matters: BFS, scheduling, buffering, level-order traversal.`
  },
  'climbing-stairs': {
    why: `Counting every possible route sounds like it needs trying all combinations — exponential work. But the answer for n stairs only needs the answers for n-1 and n-2, so the whole problem collapses to fibonacci.`,
    what: `You reach stair n either by one step from n-1 or a double step from n-2. So ways(n) = ways(n-1) + ways(n-2). Instead of exploring every path, build answers from the ground up.`,
    when: `This is the first DP pattern to master: tiny, and it teaches recurrence, base cases, and iteration. Every harder DP — house robber, coin change — is this idea grown up.`
  },
  'space-optimization': {
    why: `A full DP table can be huge when each answer only needs the previous row or the previous two values. Keeping only what you need cuts memory from O(n squared) to O(n) or O(1) — often the difference between passing and a memory-limit error.`,
    what: `Ask: does cell (i, j) only read row i-1 and the current row? Then throw away old rows and keep two rolling rows. For 1D DP that depends on the last two values, keep just two variables and roll them forward.`,
    when: `Use after normal DP works, when constraints are large. In interviews, always mention this as the follow-up optimisation.`
  },
  'stack-operations': {
    why: `Many processes are naturally last-in-first-out: undo actions, the browser back button, function calls, matching brackets. A stack models "most recent first" exactly, in O(1) per operation.`,
    what: `Like a pile of plates: push puts a plate on top, pop removes the top plate and hands it to you, peek just looks at the top plate without removing it. Always check isEmpty before popping.`,
    when: `Use for bracket matching, expression evaluation, undo systems, DFS, and monotonic-stack tricks. In Java prefer ArrayDeque; never pop without checking empty first.`
  },
  'tree-balance': {
    why: `A tree that grows only on one side is really a linked list in disguise — searches degrade from O(log n) to O(n). Balanced means every node has left and right heights differing by at most 1, which keeps the tree bushy and fast.`,
    what: `Compute heights bottom-up (post-order). At each node, compare left height vs right height, return the maximum height upward, and report unbalanced the moment any difference exceeds 1.`,
    when: `Use it as a health check on input trees, and it is also the concept behind AVL and red-black trees. It teaches the powerful pattern of returning height plus validity from children.`
  },
  'bellman-ford': {
    why: `Dijkstra breaks with negative edges, because a shortcut that reduces distance can show up late. Currency exchange and some road networks have negative weights, so you need an algorithm that tolerates them — and can detect negative cycles, where money loops forever.`,
    what: `Relax every edge, V-1 times: for each edge u to v, if going via u is cheaper, update dist[v]. After k rounds, shortest paths using at most k edges are correct. One extra round: if anything still improves, a negative cycle exists.`,
    when: `Use only when negative edges are possible. It is slower than Dijkstra — O(V x E) — so pay this cost only when negatives force you to.`
  }
  ,
  'kth-largest': {
    why: `Sorting everything just to find the 3rd biggest element wastes time when the array is huge and k is tiny. You only need the top k winners, not the full ranking.`,
    what: `Keep a min-heap of exactly k elements — your current top-k candidates, with the smallest of them (the weakest winner) at the root. Feed numbers one by one: if a number beats the root, it joins the heap and the root leaves. At the end, the root is the k-th largest.`,
    when: `Use for "k-th largest/smallest", top-k frequent, and streaming top-k questions. Complexity O(n log k) instead of O(n log n) sorting.`
  },
  'grid-dp': {
    why: `Moving on a grid has overlapping subproblems: many paths pass through the same cell, and recomputing them wastes exponential time. DP computes each cell once from its top and left neighbours.`,
    what: `Fill the grid like reading a page, left-to-right, top-to-bottom. Each cell's answer (min cost to reach it, or number of ways) comes only from above and left — cells already filled. The bottom-right cell is your final answer.`,
    when: `Use for unique paths, minimum path sum, and obstacle grids. It is the 2D version of climbing stairs — master 1D DP first, then this feels easy.`
  },
  'cycle-detection-graph': {
    why: `Cycles decide whether tasks can be scheduled, whether a network has a loop, and whether prerequisites deadlock. Detecting them early prevents infinite loops in traversal.`,
    what: `Run DFS keeping three colours per node: unvisited, in-progress (on the current path), done. If you reach a node that is still in-progress, you walked back into your own path — that is a cycle. In undirected graphs, also remember the parent you came from.`,
    when: `Use for course scheduling, dependency checks, and graph validity. It is the same colouring trick reused in topological sort.`
  },
  'house-robber': {
    why: `Greedy fails here: robbing the richest house blocks its neighbours, so picking the biggest single house can lose overall. You must compare combinations, which is exactly what DP stores.`,
    what: `For each house decide rob or skip. Best loot up to house i is: either skip house i (best up to i-1) or rob it (best up to i-2, plus this house). Keep just two running values and roll forward.`,
    when: `Use whenever consecutivepicking is forbidden (circular variant: solve twice, excluding first/last). It is climbing-stairs DP with a max instead of a sum.`
  },
  'meeting-rooms': {
    why: `Calendars, classrooms and machines all ask the same question: can these intervals share one resource, or how many resources do we need at peak? Wrong answers mean double-booked rooms.`,
    what: `Sort meetings by start time. For "can attend all", check each start against the previous end. For "minimum rooms", sweep in start order while a min-heap tracks when rooms free up; if the next meeting starts before the earliest-freeing room is ready, you need one more room.`,
    when: `Use for scheduling, platform counts, and interval overlap questions — the sorting-first reflex applies to most greedy interval problems.`
  },
  'priority-queue': {
    why: `A normal queue serves in arrival order, but scheduling, Dijkstra and top-k problems need "most urgent / smallest / largest first". A priority queue always hands you the highest-priority element next.`,
    what: `Under the hood it is a heap in an array: the top element is always the winner. Insert and remove-the-winner both cost O(log n) because the heap only rearranges along one root-to-leaf path. Java's PriorityQueue is a min-heap by default.`,
    when: `Use whenever you repeatedly need the min or max while the set keeps changing: Dijkstra, merge k sorted lists, kth largest, scheduling by priority.`
  },
  'dfs': {
    why: `Some problems need to explore a path completely before trying alternatives — mazes, puzzles, dependency chains. BFS explores level by level; DFS dives deep first, which matches recursion and backtracking thinking.`,
    what: `Go as deep as you can along one path, marking nodes visited. When you cannot go deeper, backtrack to the last branching point and try the next option. Recursion (call stack) or an explicit stack both implement this "go deep, then retreat" walk.`,
    when: `Use for connected components, cycle detection, topological sort, path-finding in mazes, and islands. Prefer iterative stack when recursion depth may explode.`
  },
  'number-of-islands': {
    why: `Counting land masses on a map, components in a network, or regions in an image all reduce to: how many separate groups of connected 1s exist? Brute-force rescanning double-counts groups.`,
    what: `Scan every cell. When you find an unvisited land cell, that starts a new island: flood-fill (BFS/DFS) to mark the whole island visited so it is never counted again. Each flood is exactly one island.`,
    when: `Use for grid component counting — maps, images, flood fill. The same flood idea answers connected-components in graphs.`
  },
  'coin-change': {
    why: `Greedy fails with arbitrary coins (amount 6 with coins 1,3,4: greedy takes 4+1+1 = 3 coins, optimum is 3+3 = 2). You need DP to guarantee the true minimum.`,
    what: `dp[a] = fewest coins for amount a. For each amount, try every coin c not larger than a: dp[a] = 1 + min(dp[a-c]). Fill amounts from 0 upward; unreachable amounts stay infinity. Answer is dp[target].`,
    when: `Use for minimum-coins / ways-to-make-change problems. It teaches unbounded knapsack thinking: unlike 0/1 knapsack, the same coin can be reused.`
  },
  'lcs': {
    why: `Comparing two sequences — document diffs, DNA strands, version files — needs the longest part they share in order. Trying every common subsequence is exponential.`,
    what: `dp[i][j] = longest common subsequence of the first i chars of A and first j chars of B. If the current chars match, take 1 + dp[i-1][j-1]; otherwise take the better of skipping a char from A or from B. Fill the table; it answers LCS length.`,
    when: `Use for sequence comparison, diff tools, and as the template for edit distance and other string DP. If you can fill this table, most 2D string DP falls into place.`
  }
  ,
  'two-sum': {
    why: `Checking every pair takes O(n squared) and times out on big arrays. The trick is to turn the partner search into an O(1) lookup: for each number x, you only need to know if (target - x) was already seen.`,
    what: `Walk the array once keeping a hash map from value to its index. For each x, compute the complement you still need (target - x). If the complement is in the map, you found the pair. Otherwise store x and move on. One pass, O(n).`,
    when: `Use for any "find two elements with property P" problem. It is the most-asked hashmap pattern in interviews — learn the complement idea, not just the code.`
  },
  'deque-operations': {
    why: `Sometimes you need to add or remove from BOTH ends — sliding-window maximum, undo/redo buffers, palindrome checks. A plain queue or stack only serves one end efficiently.`,
    what: `A deque (pronounced "deck") is a double-ended queue: insert/delete at front or rear, all O(1). Used as a queue it serves FIFO; used as a stack it serves LIFO; used cleverly (maintaining decreases) it powers sliding-window maximum in O(n).`,
    when: `Use for sliding-window problems, BFS with both-end access, and circular buffers. In Java use ArrayDeque; in Python collections.deque; in C++ std::deque.`
  },
  'segment-tree': {
    why: `Range questions ("sum/min/max between l and r") with point updates are painful naively: a query rescans O(n) elements, and an update or query repeated millions of times times out. Prefix sums fix queries but break on updates.`,
    what: `Build a binary tree over the array where each node stores the aggregate (sum/min/max) of its segment, in an array of size 4n. A range query visits O(log n) nodes that together cover the range; an update fixes O(log n) nodes on one root-to-leaf path. Stored aggregates make both fast.`,
    when: `Use when you need range queries WITH updates — the classic hard-data-structure interview topic. If there are no updates, prefix sums are simpler and faster.`
  },
  'prefix-sum-map': {
    why: `Counting subarrays with sum k by brute force is O(n squared), and a sliding window fails when negatives exist (window sums stop being monotonic). Prefix sums plus a frequency map solves it in O(n) even with negatives.`,
    what: `Let prefix[j] be the sum up to j. A subarray (i+1..j) sums to k exactly when prefix[j] - prefix[i] = k, i.e. prefix[i] = prefix[j] - k. So while scanning, count how many earlier prefixes equal (current prefix - k) using a frequency map.`,
    when: `Use for "count subarrays with sum k", zero-sum subarrays, and divisible-by-k counting. It also powers Fenwick-style dynamic problems later.`
  },
  'linear-search': {
    why: `Sometimes data is unsorted, tiny, or arrives as a stream — binary search simply cannot run. Linear search is the honest baseline every faster search must beat, and interviewers check you know its cost.`,
    what: `Walk from the first element to the last, comparing each with the target. Stop the moment you match; if you reach the end, the target is absent. No assumptions about order — that freedom is its strength and its weakness.`,
    when: `Use for unsorted or very small data, and as the correctness reference for fancier searches. Cost: O(n) time, O(1) space. Know when NOT to use it (sorted data -> binary search).`
  },
  'permutations': {
    why: `Arrangements matter everywhere — seating plans, passwords, anagrams, scheduling orders. The count explodes factorially, so generation must be systematic: fix one choice, recurse on the rest, undo, try the next.`,
    what: `Backtracking with swapping: at position i, try every remaining element in slot i (swap it in), recurse to fill i+1, then swap back (undo). When i reaches the end, the whole array is one permutation. Fix-explore-undo guarantees none are missed or repeated.`,
    when: `Use for generating all orderings (next-permutation variants, anagram generation). Warn yourself: n! grows brutally — n=10 is already 3.6 million.`
  },
  'subarray-sum-k': {
    why: `This is the classic "sliding window breaks" trap: with negative numbers, extending a window can decrease its sum, so two-pointer logic fails. Interviewers use it to check you choose the right tool, not just the fashionable one.`,
    what: `Use prefix sums with a frequency map (same core as prefix-sum-map): count earlier prefixes equal to (current prefix - k). Seeding the map with prefix 0 (empty prefix, count 1) catches subarrays starting at index 0. O(n) time handles negatives correctly.`,
    when: `Use whenever counting subarrays by sum, especially with negatives allowed. If all numbers are non-negative and you need the longest such subarray, sliding window is simpler.`
  },
  'next-greater-element': {
    why: `For each element you often need the next bigger one to the right (stock spans, temperature waits, histogram problems). Naive scanning is O(n squared) — every element rescans ahead.`,
    what: `Sweep right to left with a monotonic (decreasing) stack. Pop everything smaller than current — it can never be the answer for anything further left, because current blocks it. The stack top (if any) is the next greater element; then push current. Each element is pushed/popped once: O(n).`,
    when: `Use for next-greater/smaller, previous-greater, stock span, and histogram-area problems. The monotonic stack is the pattern; the problems are just costumes.`
  },
  'merge-sorted-lists': {
    why: `Two sorted streams (merged logs, two sorted files) must become one sorted stream without resorting everything. Sorting again wastes the order you already have.`,
    what: `Keep one pointer (cursor) at the front of each list. Repeatedly attach the smaller front node to the result and advance that list's cursor. A dummy head node makes the first attachment painless. When one list ends, tack the rest of the other on whole.`,
    when: `Use for merging sorted linked lists and as the merge step inside merge sort. Cost O(m + n) time and O(1) extra space because nodes are rewired, not copied.`
  },
  'lis': {
    why: `Finding the longest increasing run (not substring — gaps allowed) by checking every subsequence is exponential. Yet the answer length has a beautiful O(n log n) patience-sorting trick.`,
    what: `Maintain "tails": tails[len] = smallest possible tail value of an increasing subsequence of length len+1. For each x, binary-search where x extends the piles (replace the first tail >= x). The size of tails at the end is the LIS length (reconstruction needs parent links).`,
    when: `Use for longest increasing subsequence length and patience-sorting problems. Note tails is NOT an actual subsequence — only its length is correct.`
  }
  ,
  'knapsack': {
    why: `Choosing items under a weight limit to maximise value is the classic resource problem — exam subjects, budget shopping, cargo loading. Greedy by value or by lightness both fail on crafted cases, so DP must compare take-vs-skip properly.`,
    what: `dp[i][w] = best value using the first i items within capacity w. For item i (weight wt, value v): skip it (dp[i-1][w]) or take it if it fits (v + dp[i-1][w-wt]); keep the larger. Fill the table item by item; dp[n][W] is the answer. 1D optimisation iterates capacity backwards.`,
    when: `Use for 0/1 selection under a capacity. Master the take-or-skip decision — it reappears in subset-sum, partition, and target-sum problems.`
  },
  'bst-validate': {
    why: `A tree that merely looks like a BST (each node between its children locally) can still be invalid globally — a deep node can break a distant ancestor's bound. Checking validity protects every BST algorithm that trusts the ordering.`,
    what: `Carry an allowed (low, high) range down the recursion. A node must lie strictly inside its range; its left child inherits (low, node), its right child inherits (node, high). Any violation invalidates the tree. Equivalent view: inorder traversal must be strictly increasing.`,
    when: `Use to validate BST inputs before searching/inserting, and as the template for range-carrying recursion — the same idea validates heap and segment properties.`
  },
  'group-anagrams': {
    why: `Grouping anagrams by comparing every pair is O(n squared) string compares. Anagrams share a canonical fingerprint, so hashing the fingerprint groups them in one pass.`,
    what: `Compute a key per word that all anagrams share — sorted letters ("eat" -> "aet") or letter counts. Put the word into a hash map bucket under its key. Words landing in the same bucket are anagrams of each other.`,
    when: `Use for anagram grouping, duplicate detection up to equivalence, and any "group by canonical form" problem. Letter-count keys beat sorting when words are long.`
  },
  'list-middle': {
    why: `Linked lists have no random access, so "go to index n/2" needs two passes or counting first. The slow/fast trick finds the middle in one pass with O(1) memory — a favourite interview warm-up.`,
    what: `slow moves one node per step, fast moves two. When fast can no longer move two steps, slow has covered exactly half the list — it sits on the middle node. One pass, no length pre-count.`,
    when: `Use for middle node, palindrome-via-reverse-second-half, and linked-list cycle detection (same two-pointer family).`
  },
  'doubly-linked-list': {
    why: `Singly linked lists can only walk forward; deleting or inserting before a known node forces a walk from the head. Doubly lists pay one extra pointer per node to walk and edit in both directions.`,
    what: `Each node holds prev and next references. Insertion/deletion at a known node is pure pointer rewiring on both neighbours — no traversal. Traversal can run head-to-tail or tail-to-head.`,
    when: `Use when backward movement matters: LRU cache (doubly list + hash map), browser history, deque implementations. Trade-off: more memory and more pointer bugs.`
  },
  'bst-kth-smallest': {
    why: `Finding the k-th smallest by sorting wastes the BST's built-in order. The inorder traversal of a BST is already sorted, so the k-th visited node is the answer — with augmentations it can be O(log n).`,
    what: `Do an inorder (left, node, right) walk counting visited nodes. The moment the count reaches k, return that node's value — no need to visit the rest. Iterative version uses an explicit stack.`,
    when: `Use for k-th order statistics on BSTs. Mention the augmentation upgrade (store subtree sizes) when interviewers ask how to beat O(h + k).`
  },
  'mst': {
    why: `Connecting all nodes of a network (cables, roads, pipelines) as cheaply as possible, without loops, is a real-world cost problem. Any spanning tree has V-1 edges; the minimum one is the cheapest possible backbone.`,
    what: `Prim's grows one tree by always adding the cheapest edge crossing from tree to outside (min-heap). Kruskal's sorts all edges and adds each if it does not form a cycle (union-find checks). Both are greedy and both are correct — cut/cycle properties guarantee it.`,
    when: `Use for minimum-cost connection problems. Choose Prim's for dense graphs, Kruskal's for sparse; both run O(E log V) with a heap.`
  },
  'frequency-count': {
    why: `Counting occurrences is the silent first step of half of hashing problems — most-frequent element, duplicates, mode, distribution checks. Doing it with nested comparisons is O(n squared).`,
    what: `One pass with a hash map: for each value x, store count = getOrDefault(x, 0) + 1. Hash lookups are O(1) average, so the whole count is O(n) time and O(u) space for u distinct values.`,
    when: `Use whenever a problem asks how often something appears, appears twice, or is most frequent. Sorting-based counting is the O(n log n) backup when you also need sorted output.`
  },
  'course-schedule': {
    why: `Prerequisite chains can deadlock (A needs B, B needs A) making a degree impossible. Detecting this before enrolment saves students from impossible semesters — and the same test validates any dependency graph.`,
    what: `Build the course graph (edge prerequisite -> course). A valid plan exists exactly when a topological order exists, which is equivalent to "no cycle". Kahn's algorithm (repeatedly take zero-indegree courses) either lists all courses or stalls on a cycle.`,
    when: `Use for task scheduling with dependencies, build ordering, and deadlock detection. Cycle in dependency graph = impossible schedule.`
  },
  'trie': {
    why: `Hash maps answer "is this exact word stored" but not "which stored words start with this prefix" — autocomplete, spell-check, IP routing all need prefix questions fast. A trie answers prefix queries in O(length of prefix).`,
    what: `Each node holds child links per character; a word is the path from the root spelling it, with an end-of-word flag. Insert/search walk one node per character — cost depends on word length, not on how many words are stored.`,
    when: `Use for autocomplete, prefix search, and dictionary problems. Memory is the trade-off: many nodes for large dictionaries — compressed tries (radix trees) fix that.`
  },
  'big-o-basics': {
    why: `Two programs can both give correct answers, but one finishes in 1 second and the other takes 10 minutes on big data. You must know which one will survive big inputs before writing lots of code.`,
    what: `Big O is a growth label. O(1) = same work always. O(n) = work grows straight with input (one pass). O(n squared) = grows very fast (nested loops). Example: 10 items vs 1000 items - O(n) does 100x work, O(n squared) does 10000x work.`,
    when: `Use it to compare approaches before coding and to answer every interview's "time complexity?" question. Rule: drop constants and small terms, keep the fastest-growing part.`
  },
  'array-traversal': {
    why: `Almost every array problem starts with visiting elements one by one. If this simple pass is not clear in your head, every bigger pattern (two pointers, sliding window, Kadane) will feel confusing later.`,
    what: `Walk through the array from left to right with one loop, visiting each element exactly once. While walking you can print it, add it to a running total, or track the biggest value seen. One visit per element means O(n) time.`,
    when: `Use it as the base step inside almost all array problems. Example: sum of [4, 1, 7] = walk: 4, then 4+1=5, then 5+7=12. Master this walk first.`
  },
  'amortized-analysis': {
    why: `Growing lists copy everything when full, which looks expensive. But copying happens rarely (sizes 1, 2, 4, 8...), so charging the costly copy to all the cheap adds before it shows the true average picture.`,
    what: `ArrayList doubles capacity when full. Total copying for n adds is 1+2+4+... < 2n. Divide by n adds: average cost per add is O(1), even though one unlucky add copies n elements. Worst single add is still O(n) - amortized is about the average over a sequence.`,
    when: `Use it to explain why dynamic arrays, hash map resizing and stack multi-pop are "O(1) on average" in interviews. The word amortized always means: average over many operations, not every single one.`
  },
  'recursion-basics': {
    why: `Some problems are defined in terms of smaller versions of themselves - factorial, trees, Fibonacci. Writing a loop for each is painful; recursion lets the problem's own structure become the code.`,
    what: `A recursive function calls itself with a smaller input every time, until a base case stops it. Example factorial(4) = 4 * factorial(3) = 4 * 3 * factorial(2)... calls pile up on the call stack, then answers multiply back as calls return: 24.`,
    when: `Use recursion for trees, backtracking, divide-and-conquer and DP. Always check two things: a base case exists, and every call moves closer to it - otherwise infinite recursion.`
  },
  'gcd-euclid': {
    why: `You need GCD to simplify fractions, share items equally, and scale ratios. Trying every divisor from the top down is slow; Euclid found a shortcut using remainders that runs in a few steps.`,
    what: `gcd(48, 18): 48 divided by 18 leaves remainder 12, so answer = gcd(18, 12). Then 18 by 12 leaves 6: gcd(12, 6). Then 12 by 6 leaves 0 - stop, GCD is 6. Each step the numbers shrink fast (logarithmic steps).`,
    when: `Use it whenever "largest common divisor", LCM (a*b/gcd), or fraction reduction appears. The remainder trick - gcd(a,b) = gcd(b, a%b) - is the whole secret.`
  },
  'bit-operations': {
    why: `Numbers inside the computer are bits (0s and 1s). Bit tricks solve some problems in one step instead of loops - checking even/odd, power of two, counting 1-bits, finding the single unique number.`,
    what: `AND (&) keeps 1s present in both. OR (|) keeps 1s in either. XOR (^) keeps 1s that differ. Example: 12 (1100) AND 10 (1010) = 8 (1000). n & (n-1) clears the lowest 1-bit - if it becomes 0, n was a power of two.`,
    when: `Use for odd/even checks, power-of-two tests, set-bit counting and XOR puzzles (x^x cancels to 0). Interviewers love one-line bit answers - learn the 5-6 standard tricks.`
  },
  'sieve-eratosthenes': {
    why: `Checking every number for primeness one by one is slow when you need ALL primes up to a big limit (like primes up to 1 million for a sieve-based problem).`,
    what: `Write numbers 2..n in a list, all marked "maybe prime". Take the first unmarked number (2) and cross out all its multiples (4, 6, 8...). Next unmarked is 3 - cross out 6, 9, 12... Numbers never crossed out are prime. Crossing out is much less work than testing each number fully.`,
    when: `Use to generate all primes up to n quickly. Time is about O(n log log n) - nearly linear - which is why it beats per-number prime testing for bulk prime lists.`
  },
  'modular-arithmetic': {
    why: `Answers can become astronomically huge (factorials, powers). Computers overflow and slow down. Keeping only remainders makes numbers tiny and safe - this is how coding platforms and cryptography handle big calculations.`,
    what: `Modulo = remainder after division. Rules: you may add/multiply remainders separately: (a*b) mod m = ((a mod m) * (b mod m)) mod m. Example: 7^3 mod 5: 7 mod 5 = 2, 2^2=4, 4*2=8, 8 mod 5 = 3. Fast power also squares and reduces each step.`,
    when: `Use whenever the problem says "answer modulo 10^9+7". It appears in combinatorics (nCr), fast exponentiation and hashing. Always reduce at every step.`
  },
  'prefix-sums': {
    why: `Many questions ask the same thing again and again: "what is the total of this part of the array?" Scores, money, marks - part-totals are asked everywhere. Adding the part every time from scratch is slow, like walking from home every time you want to know today's total steps.`,
    what: `First make a running-total list called prefix. Start with 0. For arr = [2, 3, 5, 4] the prefix list is [0, 2, 5, 10, 14] - prefix[i] means total of the first i elements. Now sum of arr[1..3] (elements 3,5,4) is just prefix[4] - prefix[1] = 14 - 2 = 12. Two numbers, one subtraction, no loop!`,
    when: `Use it for range-sum questions ("sum from position l to r" many times) and subarray problems. One weakness to remember: changing one value (point update) breaks it - Fenwick trees fix that later. Preprocess once O(n), answer each query O(1).`
  },
  'two-pointers': {
    why: `Many problems need comparing pairs from both ends of a sorted array. Checking every pair is O(n squared); two pointers solves it in one walk because sorted order tells you exactly which side to move.`,
    what: `Put left at the start, right at the end. Look at their sum. Too small? Move left right (bigger partner needed). Too big? Move right left. Example [2,7,11,15] target 9: 2+15=17 too big, move right; 2+11=13 too big, move right; 2+7=9 found. Both pointers only move forward: O(n).`,
    when: `Use for two-sum in sorted arrays, reverse-in-place, removing duplicates, container-with-most-water, and palindrome checks. Rule: it works when moving a pointer predictably improves the answer - usually because the array is sorted.`
  }
  ,
  'move-zeroes': {
    why: `The task "push all zeroes to the end, keep order of other numbers" comes up everywhere (cleaning data). Sorting would destroy order and cost O(n log n) - a single pass with two pointers does it in one walk.`,
    what: `Keep a write pointer at the position where the next non-zero should go. Walk left to right: whenever you see a non-zero, place it at the write pointer and move right pointer. Zeroes get filled at the end automatically. Example [0,1,0,3,12] becomes [1,3,12,0,0] in one pass.`,
    when: `Use for stable partition problems (non-zeroes first, remove duplicates sorted, flags partition). Memory O(1) - same array, no copy.`
  },
  'kadane': {
    why: `Finding the best-running stretch of a journey (maximum subarray sum) by checking every stretch is O(n squared). Kadane notices you only need to keep the best ending at the current position.`,
    what: `Walk once keeping two numbers: bestEndingHere (best sum of a subarray ending exactly here) and bestSoFar (best anywhere). At each number x: bestEndingHere = max(x, bestEndingHere + x) - either start fresh at x or extend yesterday's stretch. Example [-2,1,-3,4,-1,2,1] gives best 6 from [4,-1,2,1].`,
    when: `Use for maximum subarray sum/coins/profit variants. It is really tiny DP: remember only the previous answer. Watch out: all-negative arrays - answer is the largest (least negative) single element.`
  },
  'sliding-window': {
    why: `Questions about every group of k consecutive items (best 3-day average, longest stretch without repeats) waste time if you re-add each group from zero. The window slides: neighbours share most elements.`,
    what: `Keep a window (a moving group). Slide it one step: remove the element leaving on the left, add the new element entering on the right - update the answer in O(1). Example [2,1,5,1,3,2] with k=3: windows sum 8, 7, 9, 6 - maximum is 9, found in one walk.`,
    when: `Use for fixed-size window problems directly; for variable windows, expand right and shrink left while the condition breaks. One pass O(n) instead of O(n*k).`
  },
  'matrix-traversal': {
    why: `Grids (images, game boards, tables) must be visited cell by cell. Wrong loop order or wrong bounds causes crashes or skipped cells - the pattern must become automatic before harder grid DP.`,
    what: `Two nested loops: outer loop picks the row, inner loop picks the column. Visit order is row-major: row 0 left-to-right, then row 1, and so on. Total visits = rows x columns. Example [[1,2],[3,4]] visits 1,2,3,4. Diagonal cells are where row equals column.`,
    when: `Use as the base for every grid problem (search, spirals, DP). Always bound the inner loop by that row's length - jagged matrices have different row sizes.`
  },
  'hash-map-basics': {
    why: `Arrays are great when you search by position, terrible when you search by value (checking every slot). Real programs constantly ask "have I seen this key before, and what value goes with it?" - a hash map answers in about one step.`,
    what: `A hash map (dictionary) stores key -> value pairs. It turns the key into a bucket number (hash), jumps straight to that bucket, and compares keys there. Average cost of put/get is O(1) - like a superhero register book instead of reading every page. Collisions (two keys, same bucket) are handled internally.`,
    when: `Use for frequency counting, two-sum complements, caches, and any "seen before?" lookup. Caveat: iteration order is not guaranteed in hash maps - use TreeMap when sorted order matters.`
  },
  'longest-consecutive': {
    why: `Sorting to find the longest run of consecutive numbers costs O(n log n). But consecutive means x+1, x+2... - with a hash set you can extend runs in O(1) per number without sorting.`,
    what: `Put all numbers in a HashSet. For each number x, only start counting if x-1 is NOT in the set (x is the start of a run). Then walk x+1, x+2... counting length while present. Track the maximum run. Each number is visited about twice: O(n).`,
    when: `Use for longest consecutive sequence and similar "run detection" problems. The start-check (x-1 absent) is the key trick that avoids recounting inside runs.`
  },
  'binary-search': {
    why: `Linear search checks every element - a million elements means up to a million checks. Sorted data lets you throw away half the candidates with every single comparison.`,
    what: `Look at the middle element. Target bigger? Discard the left half. Target smaller? Discard the right half. Equal? Found. Example [1,3,5,7,9,11,13] target 7: middle is 7 - found in 1 step. A million elements need only about 20 steps because the range halves each time.`,
    when: `Use only on sorted data. It also powers lower/upper bounds, rotated search, and binary-search-on-answer. Remember: unsorted input silently gives wrong answers.`
  },
  'lower-upper-bounds': {
    why: `Normal binary search stops at any match, but duplicates ask harder questions: first position where value >= target (lower bound) and first position where value > target (upper bound). Insertion points and occurrence counts both come from these.`,
    what: `Lower bound: binary search that keeps the best candidate and always moves left when arr[mid] >= target, right otherwise - it lands on the first >= target. Upper bound is the same with > instead of >= - lands just after the last occurrence. Count of target = upper - lower.`,
    when: `Use for first/last occurrence, insertion position, and range-of-equal-values problems. Interviewers probe exactly the >= vs > difference - say it out loud while coding.`
  },
  'first-last-occurrence': {
    why: `Normal binary search finds any one match, but duplicates need the full span: first index, last index, and how many times the value occurs. A linear scan for a million elements is too slow when data is sorted.`,
    what: `Run two binary searches. First finds the lower bound (first position >= target) - if that element equals target, it is the first occurrence. Second finds the upper bound (first position > target) minus 1 - the last occurrence. Example [1,2,4,4,4,5,6], target 4: first=2, last=4, count=3. Two halvings: O(log n).`,
    when: `Use whenever duplicates exist in sorted data and you need the range or count. Absent target: report -1 style (first/last invalid) - check bounds before accessing.`
  },
  'rotated-array-search': {
    why: `A rotated sorted array (like [4,5,6,7,0,1,2]) breaks plain binary search because the middle alone does not tell you which side holds the target. Linear scan is O(n) - too slow for big sorted data.`,
    what: `At each step one half is always properly sorted. Check: if arr[mid] >= arr[lo], the left half is sorted - target inside [arr[lo], arr[mid])? go left, else go right. Otherwise the right half is sorted - use the mirror test. Half the candidates still die each step: O(log n).`,
    when: `Use for rotated sorted arrays (also with duplicates - then shrink the ambiguous lo). The sorted-half check is the whole trick; say it out loud in interviews.`
  }
  ,
  'binary-search-answer': {
    why: `Some answers are numbers (smallest capacity that works, minimum days needed) where checking a guess is easy but computing the answer directly is hard. Trying every guess from 1 upward is far too slow.`,
    what: `Treat the answer itself as a sorted range and binary search it. Guess the middle value, run a feasibility check ("can we finish within x days?"). If yes, try smaller; if no, try bigger. Example: smallest ship capacity for packages in 5 days - check capacity mid, halve the range each time. About log(range) checks.`,
    when: `Use whenever the predicate is monotonic: once x works, every bigger x also works. Interview problems: book allocation, aggressive cows, koko eating bananas, minimum days for bouquets.`
  },
  'bubble-sort': {
    why: `Sorting is needed before searching, merging and almost every real task (leaderboards, reports). Bubble sort is the simplest sorting idea to learn first: compare neighbours, swap if wrong order, repeat.`,
    what: `Walk through the array comparing each pair of neighbours. If left is bigger, swap them. After one full pass, the biggest remaining number "bubbles" to the end. Repeat passes on the shrinking unsorted part. Example [5,2,9,1]: pass 1 swaps to [2,5,1,9] - 9 is fixed at the end. Worst case O(n squared), but already-sorted input stops after one pass (swapped flag).`,
    when: `Use bubble sort only to LEARN sorting basics - never in real code (use Arrays.sort). Its early-exit idea (if nothing swapped, already sorted) is still a useful trick inside other algorithms.`
  },
  'insertion-sort': {
    why: `Some data arrives almost sorted (mostly sorted logs, typing in a sorted list). Bubble sort wastes passes; insertion sort sorts each new element into its place like playing cards in your hand - nearly free when data is already nearly sorted.`,
    what: `Keep the left part sorted. Take the next element (key) and shift bigger elements one step right until you find key's correct slot, then place it. Example [5,2,9,1]: take 2, shift 5 right, place 2 first -> [2,5,9,1]; take 1, shift 9,5,2 right, place first -> [1,2,5,9]. Best case (sorted) O(n), worst O(n squared).`,
    when: `Use for tiny or nearly-sorted data - this is exactly why TimSort (Python/Java sort) uses insertion sort for small runs inside merge sort.`
  },
  'merge-sort': {
    why: `Bubble/insertion degrade to O(n squared) on big data - a million elements means a trillion steps. Merge sort guarantees O(n log n) always, by divide and conquer.`,
    what: `Split the array in half again and again until pieces have 1 element (already sorted). Then merge pairs of sorted halves: walk both with two fingers, always taking the smaller front element into a temp array. Example [38,27,43,3] splits to [38,27] and [43,3], sorts to [27,38] and [3,43], merges to [3,27,38,43].`,
    when: `Use when guaranteed speed and stability matter (external sorting, linked lists). Cost: O(n) extra space for the merge buffer. It is the model for every divide-and-conquer solution.`
  },
  'quick-sort': {
    why: `Merge sort needs extra space. Quick sort sorts mostly in-place by choosing a pivot and partitioning around it - in practice the fastest general-purpose sort, used inside most standard libraries' ancestors.`,
    what: `Pick a pivot (say last element). Partition: move all smaller elements left of it and bigger right - pivot lands in its final sorted place. Recurse on both sides separately. Example [10,7,8,9,1,5] pivot 5: smaller [1] left, bigger right, pivot fixed in middle, sort each side. Average O(n log n), worst O(n squared) if pivots are always extreme (sorted input + last-element pivot).`,
    when: `Use the idea for partition-based problems (k-th smallest via quickselect). In real code always use the library sort; in interviews, quick sort explains partitioning, recursion depth and worst-case awareness.`
  },
  'merge-intervals': {
    why: `Calendars, bookings and busy-time calculations give overlapping time ranges that must be merged into clean blocks. Checking every pair for overlap is slow and error-prone.`,
    what: `Sort intervals by start time first. Then sweep once keeping a "current" merged interval: if the next interval overlaps it, extend current's end; otherwise save current and start a new one. Example [[1,3],[2,6],[8,10]] sorted stays same; [1,3] and [2,6] overlap -> merged [1,6]; [8,10] separate. Sorting dominates: O(n log n).`,
    when: `Use for merging busy times, booking calendars, and as step 1 of meeting-rooms questions. The sort-first-sweep-once pattern solves most interval problems.`
  },
  'backtracking-basics': {
    why: `Many puzzles need trying combinations systematically - subsets, permutations, Sudoku, N-Queens. Brute force by hand misses cases; backtracking explores every branch but prunes dead ends early because it undoes wrong choices instantly.`,
    what: `Three beats repeat: CHOOSE a next option, EXPLORE deeper with it, then UN-CHOOSE (undo) and try the next option at this level. A base case (complete solution found / no choices left) records the answer. Think maze-walking: take a path, hit a wall, back up to the last turning, try the other way.`,
    when: `Use whenever the problem asks to generate ALL solutions (subsets, permutations, combinations, Sudoku, N-Queens). Stop condition and undo step are the two parts beginners forget - both are mandatory.`
  },
  'subsets': {
    why: `Choosing any group from items (possible teams, test cases, power sets) needs every combination listed, not just one answer. With n items there are 2^n subsets - trying random picks will miss some and repeat others.`,
    what: `Walk the list deciding in or out for each item (include/exclude recursion), recording the current selection at every leaf. Or iterative doubling: start with [[]], for each new item duplicate every existing subset with the item added. Example [1,2,3] gives 8 subsets: [], [1], [2], [3], [1,2], [1,3], [2,3], [1,2,3].`,
    when: `Use for power-set generation and as the skeleton for subset-sum style problems. Warn yourself: 2^n explodes - n=25 is already 33 million subsets.`
  },
  'combinations': {
    why: `Choosing k items from n (team of 3 from 10) - order does not matter, so permutations overcount massively. Combinations generate each choice set exactly once, in sorted order.`,
    what: `Backtrack choosing the next item at or after the current index, recursing until k items are picked, then record and undo. The start-index rule (next pick > previous pick) guarantees no duplicates and no reorderings of the same set. Example choose 2 from [1,2,3]: [1,2], [1,3], [2,3] - only 3, not 6.`,
    when: `Use for "choose k" problems where order is irrelevant (combination sum, subsets of fixed size). Total count is C(n,k) - far smaller than permutations P(n,k) = n!/(n-k)!.`
  },
  'combination-sum': {
    why: `Finding combinations that add up to a target (coin-like combinations of candidates) by trying everything repeats work and duplicates answers in different orders. Backtracking with pruning explores only valid paths.`,
    what: `Sort candidates. Recursively pick a candidate at index i (reuse allowed: stay at same i), subtract it from remaining target, recurse; when target hits 0 record the combination. Undo and try next candidate. The index rule keeps combinations unique and sorted. Example candidates [2,3,6,7], target 7: [2,2,3] and [7].`,
    when: `Use for target-sum combination generation (unbounded reuse) and subset-sum variants. Prune hard: if candidate > remaining target, smaller-index branches deeper will only get worse after sorting.`
  }
  ,
  'word-search': {
    why: `Word puzzles (board games, dictionary checks on a grid) need to find a word in every direction from every cell. Trying straight lines only misses bent paths - DFS explores all paths systematically.`,
    what: `For each cell matching the word's first letter, run DFS: try to extend to neighbours matching the next letter, in all 4 directions. Mark the cell visited on the current path (so you cannot reuse it), recurse, then unmark (backtrack). Example word "ABCCED" on a board - DFS walks A->B->C->C checking letters step by step.`,
    when: `Use for grid word search and path existence problems. The mark/unmark pair is essential: forgetting to unmark makes later paths incorrectly blocked.`
  },
  'singly-linked-list': {
    why: `Arrays waste memory when size is unknown and shifting elements is costly. Linked lists grow node by node and insert/delete in O(1) at a known position - the data structure behind queues, stacks and LRU caches.`,
    what: `Each node stores one value and one next pointer to the following node. The head pointer is your entry. Example list 1->2->3: head points to node(1), its next to node(2), its next to node(3), whose next is null (end). Traverse by following next pointers; insert/delete rewires pointers. No random access - reaching node 100 means walking 100 steps.`,
    when: `Use when size changes constantly and order matters but index access does not. Know the trade-off cold: O(1) insert/delete at known node vs O(n) search/access.`
  },
  'list-reverse': {
    why: `Reversing a linked list seems simple until pointers get tangled: rewire one link wrongly and the rest of the list is lost forever. It is THE pointer-manipulation drill every linked-list problem builds on.`,
    what: `Keep three pointers: prev=null, curr=head, next. For each node: save next = curr.next FIRST (do not lose the rest), flip curr.next = prev, then advance prev=curr and curr=saved next. Example 1->2->3 becomes 3->2->1; prev ends as the new head. Forgetting to save next is the classic disaster.`,
    when: `Use for reversing lists, palindrome checks (reverse second half), and every pointer-rewiring problem. State the save-next step out loud in interviews - it proves you will not lose the list.`
  },
  'cycle-detection': {
    why: `A linked list with a cycle loops forever - any naive traversal hangs. Detecting the loop (and where the whole list ends) is essential before processing unknown lists, and it teaches the tortoise-hare trick reused everywhere.`,
    what: `Floyd's tortoise and hare: slow moves 1 step, fast moves 2 steps. No cycle: fast reaches null quickly. With a cycle: fast gains one step per round inside the loop and must land exactly on slow - they meet. Example cycle 1->2->3->4->2: hare laps tortoise inside the loop within a few rounds.`,
    when: `Use for cycle detection in linked lists and happy-number style problems. O(n) time, O(1) space - no visited set needed. To find cycle START, restart one pointer from head and move both by 1 until they meet.`
  },
  'longest-substring': {
    why: `Finding the longest stretch of a string without repeated characters by checking every substring is O(n cubed)-ish. The variable sliding window grows and shrinks in one pass instead.`,
    what: `Keep a window [left, right] with all distinct characters and a last-seen map. Expand right one char at a time; if that char already appears in the window, move left past its previous occurrence. Update the best length every step. Example "abcabcbb": window grows a-b-c (3), repeat a forces left jump, best stays 3.`,
    when: `Use for longest substring without repeats and at-most-k-distinct variants. The last-seen index map (not just a set) is what makes the left-jump O(1).`
  },
  'balanced-parentheses': {
    why: `Matching brackets correctly (code editors, compilers, calculators) cannot be done by counting alone - "([)]" has balanced counts but wrong nesting. Order matters, which is exactly what a stack remembers.`,
    what: `Scan left to right. Opening bracket? Push it. Closing bracket? Pop and check it matches the top - mismatch means unbalanced. At the end the stack must be empty. Example "({[]})": push (, {, [ then ] matches [, } matches {, ) matches ( - empty stack, balanced. "([)]" fails at ) because top is [.`,
    when: `Use for bracket validation, expression parsing and undo systems - anywhere the LAST opened thing must close FIRST (LIFO). Counting characters is a trap; use the stack.`
  },
  'monotonic-stack': {
    why: `Problems asking for next greater/smaller element by brute force rescan ahead for every element - O(n squared). A monotonic stack answers each element in amortized O(1) by remembering candidates in order.`,
    what: `Keep a stack whose values stay decreasing (for next-greater). Sweep left to right: while the stack top is smaller than current, pop it - current is its next greater (smaller ones can never win later because current blocks them). Then push current. Example [2,1,4,3]: 4 pops 1 and 2 (both answer 4), 3's next greater is none (-1). Reverse sweep gives previous-greater.`,
    when: `Use for next/previous greater/smaller, stock span, and histogram largest-rectangle. The invariant question to ask: "is my stack increasing or decreasing, and who gets popped by whom?"`
  },
  'sliding-window-max': {
    why: `Finding the maximum of every window of size k by rescanning each window costs O(n*k). The maximum of a moving window only changes when the maximum leaves or a bigger element enters - a deque tracks exactly those candidates.`,
    what: `Maintain a deque of indexes whose values are decreasing. Front of deque = current window maximum. When sliding: drop indexes that left the window (front), and from the back remove all smaller-or-equal values (they can never be max while current bigger element lives), then add the new index. Each index enters/leaves once: O(n).`,
    when: `Use for sliding-window maximum/minimum in arrays and streams. The deque stores candidates, never all window elements - that size control is the whole trick.`
  },
  'binary-tree-traversals': {
    why: `Trees store hierarchy (families, folders, org charts). Different questions need different visit orders: printing a family tree top-down, evaluating an expression tree, or reconstructing a tree from traversals.`,
    what: `DFS visits depth-first with three orders. Preorder (root, left, right): copy a tree top-down. Inorder (left, root, right): for BSTs this yields sorted order. Postorder (left, right, root): safe deletion/evaluation bottom-up. Example tree 1(2,3): preorder 1,2,3; inorder 2,1,3; postorder 2,3,1. Recursion depth = tree height.`,
    when: `Use preorder for copying/serialization, inorder for BST sorted output, postorder for deletion and expression evaluation. Naming the order (= where root is visited) answers most traversal questions.`
  },
  'level-order': {
    why: `Some questions are per-level: widest level, level averages, zigzag printing, shortest path in unweighted trees. DFS jumps between levels; BFS with a queue naturally processes level by level.`,
    what: `Enqueue the root. Repeatedly dequeue the front node, output it, enqueue its children at the back. Because a queue is FIFO, all of level d finishes before level d+1 starts. Example 1(2,3) with children: 1, then 2,3, then their children - perfect level order [1,2,3,4,5,6,7] for the sample tree. Record level size before draining to group by level.`,
    when: `Use for level grouping, BFS shortest path (unweighted), and minimum depth. Queue space is O(w) for the widest level - state that cost in interviews.`
  }
  ,
  'tree-height-diameter': {
    why: `Tree height tells you recursion depth and balance; diameter (longest path between any two nodes) measures the tree's longest stretch — answers needed for balance checks, network latency and tree-shape questions.`,
    what: `Height is a post-order recursion: height(null)=0, height(node)=1+max(height(left), height(right)). While computing heights bottom-up, at each node the candidate diameter through it is height(left)+height(right) - keep the maximum over all nodes. Example a balanced 7-node tree: height 3, diameter 4 edges (leaf -> root -> other leaf).`,
    when: `Use for height, diameter, and balanced checks. Both are O(n) single post-order passes returning height upward while tracking the best diameter seen.`
  },
  'lca': {
    why: `Finding the closest common ancestor (family-tree meeting point, org-chart manager, git merge base) by comparing root-to-node paths works but wastes time and space. The recursive version finds it in one walk.`,
    what: `LCA(root,p,q): if root is p or q, return root. Recurse left and right. If both sides return non-null, this root is the meeting point - return it. If only one side found a target, return that side's answer upward unchanged. Example nodes under different subtrees of root: both sides non-null at root - root is the LCA.`,
    when: `Use for lowest common ancestor in binary trees and BSTs (BST version stops earlier using ordering). The both-sides-non-null condition IS the algorithm - state it clearly.`
  },
  'bst-search-insert': {
    why: `Unsrted arrays search in O(n). A Binary Search Tree keeps sorted order plus tree shape, so search/insert/delete take O(h) - logarithmic when balanced - because each comparison discards half the candidates.`,
    what: `Rule: left subtree < node < right subtree, everywhere. Search: compare at root, go left if smaller, right if bigger, until found or null. Insert: walk the same path and attach as a leaf where null is found. Example inserting 8 into [5,3,9]: 8>5 go right, 8<9 go left - attach under 9. Skipped balance can degenerate to O(n) (sorted input = linked list shape).`,
    when: `Use for ordered-set operations (search/insert/delete/min/max/predecessor). Know the degenerate worst case cold - it is why AVL/red-black balanced BSTs exist.`
  },
  'min-heap': {
    why: `Repeatedly needing the smallest element (scheduling, Dijkstra, top-k) by sorting costs O(n log n) upfront and rescanning costs O(n) per extraction. A min-heap always keeps the minimum at the root for O(log n) updates.`,
    what: `Store a complete binary tree in an array (children of i at 2i+1, 2i+2), keeping parent <= children everywhere. Insert appends at the end then sifts UP swapping with smaller parents. Extract-min removes root, moves last leaf to root, sifts DOWN swapping with smaller child. Peek-min is just the root: O(1).`,
    when: `Use whenever the minimum/maximum must be extracted repeatedly while elements keep arriving: priority queues, Dijkstra, merge k sorted lists, kth largest.`
  },
  'max-heap': {
    why: `Same need as min-heap but reversed: schedulers, largest-first processing and heap sort need the maximum instantly and repeatedly. Sorting once is wasteful when elements keep streaming in.`,
    what: `Mirror image of min-heap: parent >= children everywhere, maximum at root (index 0). Insert sifts up while bigger than parent; extract-max sifts down while a child is bigger. Heap sort builds a max-heap then repeatedly extracts max to the end - O(n log n) sorting in place.`,
    when: `Use for max-first queues and heap sort. In Java, PriorityQueue is a min-heap by default - pass a reverse comparator for max-heap behaviour.`
  },
  'heap-operations': {
    why: `Insert, extract, peek and build-heap are the four operations every heap problem (priority queues, scheduling, Dijkstra, top-k) is assembled from. Confusing sift-up with sift-down is a common interview slip.`,
    what: `Sift-UP (insert): new element starts at the last leaf, swaps upward while it outranks its parent - O(log n) levels. Sift-DOWN (extract): displaced root swaps with its stronger child until heap order holds - O(log n). Build-heap sifts down from the last parent upward: O(n) total. Each swap moves one level; tree height is about log2(n).`,
    when: `Use sift-up for insertions, sift-down for deletions and building. Say the invariant out loud: after every operation, every parent outranks its children.`
  },
  'merge-sorted-lists-heap': {
    why: `Merging k sorted lists pairwise costs O(N log k) with repeated two-list merges and lots of constant overhead. Keeping only the k list-heads in a min-heap always surfaces the global next element in O(log k).`,
    what: `Push the first element of every list into a min-heap (value, list#, position). Repeatedly pop the smallest, append it to the answer, and push the next element from that same list. Heap size stays k. Example [[1,4,5],[1,3,4],[2,6]] pops 1,1,2,3,4,4,5,6 in order. Total O(N log k) for N total elements.`,
    when: `Use for merging many sorted streams (log files, sorted chunks). Contrast with two-list merge (O(m+n), no heap) - interviewers ask both back to back.`
  },
  'graph-representation': {
    why: `Every graph algorithm (BFS, Dijkstra, shortest paths) first needs the graph stored so neighbours are reachable fast without scanning all edges. The wrong representation wastes memory or makes neighbour lookup painfully slow.`,
    what: `Adjacency list: a map from each vertex to its neighbour list, e.g. A -> [B, C]. Memory O(V + E), visiting neighbours costs O(degree). Adjacency matrix: a V x V table, cell (u,v) says if edge u-v exists. Memory O(V squared), edge check O(1), but neighbour scan costs O(V). Sparse graphs (few edges) favour lists; dense graphs may favour matrices.`,
    when: `Use adjacency lists for BFS/DFS/Dijkstra on real-world sparse graphs. State the trade-off in one line in interviews: list = memory-light, matrix = O(1) edge test.`
  },
  'bfs': {
    why: `Finding shortest routes, spreading influence level by level, or exploring friends-of-friends needs layer-by-layer order. DFS jumps deep and can report a long path first; BFS guarantees the first time you reach a node is via the fewest edges.`,
    what: `Queue discipline: start at the source (mark visited, enqueue). Repeatedly dequeue the front, visit its unvisited neighbours (mark + enqueue), record distance parent+1. Example from A on A-B,A-C,B-D,B-E,C-F,E-F: order A, B, C, D, E, F with distances 0,1,1,2,2,2 - levels are processed in order because FIFO. Mark visited at ENQUEUE time, not dequeue, or nodes enter twice.`,
    when: `Use for shortest path in unweighted graphs, level-order traversal, connected components and multi-source BFS (rotten oranges style). Time O(V + E).`
  },
  'topological-sort': {
    why: `Task lists with prerequisites (course order, build steps, spreadsheet recalculation) need an order where every task comes after its dependencies. Listing tasks arbitrarily breaks those dependencies and can deadlock.`,
    what: `Kahn's algorithm: count indegree (incoming edges) per node, queue all zero-indegree nodes, output one, remove its outgoing edges (neighbours' indegree drops), enqueue newly-zero nodes. If output count < V, the remaining nodes form a cycle - no valid order exists. DFS post-order reversed is the recursive alternative.`,
    when: `Use for course scheduling, build ordering and dependency resolution. Always state the cycle case: topo order exists if and only if the directed graph is acyclic.`
  }
  ,
  'dijkstra': {
    why: `Finding the cheapest route in a road network (travel time, fare, latency) needs more than BFS: edge weights differ, so fewest-hops is not cheapest-cost. Dijkstra settles cities in increasing final distance using a priority queue.`,
    what: `Keep dist[] = best known distance from the source, start dist[source]=0, others infinity, and a min-heap of (distance, city). Repeatedly pop the closest unsettled city - its distance is FINAL (any other route would go through a farther city plus positive roads). Relax its roads: if going via this city beats a neighbour's dist, update it and push the improvement. Example: A=0 settle, relax to C=2, B=4... C settles at 2 before B can improve it. Works only with non-negative weights.`,
    when: `Use for shortest paths with positive weights (maps, networks, costs). If negative edges exist, switch to Bellman-Ford. Complexity O(E log V) with a binary heap.`
  },
  'disjoint-sets': {
    why: `Problems keep asking "are these two items already in the same group?" (dynamic connectivity, Kruskal cycle checks, component counting). Scanning members each time is slow; union-find answers in nearly O(1) with path compression.`,
    what: `Each element points to a parent; roots (self-parent) are group leaders. find(x) walks to the root, flattening the path so future finds are one hop. union(a,b) attaches one root under the other (by rank/size to keep trees shallow). Example union(1,2), union(2,3): all roots become 1, finds compress straight to it. The alpha(n) cost is effectively constant.`,
    when: `Use for connectivity queries, Kruskal's MST cycle tests, and counting components under merges. Remember path compression + union by rank together are what make it near-O(1) - either alone is not enough for the guarantee.`
  },
  'greedy-choice': {
    why: `Some problems (activity selection, Huffman coding, fractional knapsack) have the property that the best overall answer can be built by repeatedly taking the locally best choice - no backtracking needed. Recognising WHEN greedy is safe is the skill.`,
    what: `Greedy property: a globally optimal solution starts with the locally optimal choice. Exchange argument: take any optimal solution, swap its first differing choice for the greedy one, and the total does not get worse - repeat to transform optimal into greedy. Activity selection: always pick the earliest-finishing compatible activity. Counter-test: coin change with [1,3,4] target 6 - greedy (4+1+1) loses to optimal (3+3), so greedy is unsafe there.`,
    when: `Use greedy only when you can sketch the exchange argument (earliest finish, closest expiry, smallest Huffman merge). If a small counterexample beats greedy, switch to DP.`
  },
  'interval-scheduling': {
    why: `Choosing the maximum number of non-overlapping meetings/classes/tasks from competing intervals is a daily scheduling problem. Checking every subset is exponential; greedy by earliest finish solves it in O(n log n).`,
    what: `Sort intervals by END time. Walk through picking an interval whenever it starts at or after the last picked end time ("does not overlap"). Earliest-finish-first leaves maximum room for everything else - exchange argument: any optimal schedule's first meeting can be swapped for the earliest-finishing one without losing count. Example meetings ending earliest first packs [1,3],[4,5],[8,10] style picks optimally.`,
    when: `Use for activity selection / maximum number of non-overlapping intervals. Mirror problems (minimum rooms to remove) reuse the same sorted sweep with counts.`
  },
  'dp-basics': {
    why: `Many problems answer themselves by recomputing smaller versions hundreds of times (fibonacci without memo is exponential). DP notices overlapping subproblems and optimal substructure, computes each once, and reuses it.`,
    what: `Three ingredients: (1) State - what exactly does dp[i] mean? ("best answer for first i items"). (2) Recurrence - dp[i] from smaller states, e.g. dp[i] = max(dp[i-1], dp[i-2] + x). (3) Base cases - smallest answers written directly. Compute in increasing order (tabulation) or recursion+cache (memoization). Example climbing stairs dp[i] = dp[i-1] + dp[i-2] from dp[1]=1, dp[2]=2 builds 1,2,3,5,8...`,
    when: `Use DP when subproblems overlap AND the answer breaks into optimal smaller answers. Before coding, say state, recurrence, base cases out loud - that sentence is the interview answer skeleton.`
  },
  'fenwick-tree': {
    why: `Prefix sums answer range sums in O(1) but a single point update forces rebuilding O(n) prefixes. Real data changes constantly (scores, counters), so queries must survive updates fast. Fenwick trees (Binary Indexed Trees) give O(log n) for both.`,
    what: `Store the array in a tree[] where tree[i] holds the sum of a block ending at i whose size is i's lowbit (lowest set bit). Example indices 1-based: tree[12] covers elements 5..12 (lowbit 4... block of 4: 9..12 - lowbit of 12 is 4). Prefix query adds O(log n) blocks; point update adds delta to O(log n) blocks upward. Less memory than segment trees (n vs 4n), similar speed for prefix sums.`,
    when: `Use for dynamic prefix sums, inversion counting and range-frequency problems. Choose segment tree instead when you need arbitrary range aggregates (min/max) with updates.`
  }
};

export const SIMPLE_NOTES = {
  'big-o-basics': {
    idea: `Big O answers one question: if the input becomes 2 times bigger, how much more work does the program do? O(1) means same work always. O(n) means double input, double work. O(n squared) means double input, about 4 times work. It never tells exact seconds - only how work grows.`,
    like: `Think of packing a bag. Checking one pocket is O(1). Checking every pocket once is O(n). Checking every pocket against every other pocket is O(n squared) - it explodes fast.`
  },
  'amortized-analysis': {
    idea: `Most adds to a growing list are cheap. Rarely, the list is full and everything must be copied into a bigger list. That one costly add looks scary, but it happens so rarely that the average cost per add is still O(1).`,
    like: `Like paying a big yearly fee in small daily amounts: one day hurts, but averaged over the year it is small every day.`
  },
  'recursion-basics': {
    idea: `A recursive function solves a big problem by solving a smaller copy of the same problem, again and again, until the copy is so small the answer is obvious. That stopping point is called the base case.`,
    like: `Russian dolls: open the big doll, inside is a smaller doll, open that, and so on, until the tiniest doll that does not open. Then close them back up, one answer at a time.`
  },
  'gcd-euclid': {
    idea: `GCD means the biggest number that divides both numbers exactly, with nothing left over. Euclid's trick: gcd(a, b) equals gcd(b, remainder when a is divided by b). The numbers shrink quickly until one becomes zero.`,
    like: `Like measuring a long rope with a shorter rope again and again: each time you use the leftover piece to measure the last piece, until nothing is left. The last piece size is the GCD.`
  },
  'bit-operations': {
    idea: `Computers store numbers as bits (0 and 1). Bit operations work directly on those bits: AND keeps bits that are 1 in both numbers, OR keeps bits that are 1 in either, XOR keeps bits that differ. Each operation is one very fast step.`,
    like: `Think of light switches in a row. AND means ON only if both people say ON. OR means ON if at least one says ON. XOR means ON only if the two answers are different.`
  },
  'modular-arithmetic': {
    idea: `Modulo means the remainder after division - like clock time wrapping around after 12. Modular arithmetic keeps only the remainder, so huge numbers stay small and safe to calculate with.`,
    like: `A clock: 13 o'clock becomes 1, because 13 divided by 12 leaves remainder 1. Counting in dozens wraps exactly the same way - only the remainder matters.`
  },
  'binary-search-answer': {
    idea: `Sometimes the answer itself is a number (like the smallest capacity that works) and checking a guess is easy, but finding the answer directly is hard. Then binary search works on the answer: try the middle guess, check if it works, and search the lower or upper half.`,
    like: `Finding the right temperature for cooking: too hot, try lower; too cold, try higher. Every check cuts the possible range in half, so you land on the exact answer fast.`
  },
  'rotated-array-search': {
    idea: `A sorted array can be rotated - cut at some point and the two halves swapped - so it looks sorted in two pieces. Binary search still works: at each step, first check which half is properly sorted, then see if the target falls inside that sorted half.`,
    like: `A book torn at a random page and re-glued: each half is still in reading order. To find a page, first tell which half it belongs to, then search only there.`
  },
  'backtracking-basics': {
    idea: `Backtracking tries choices one by one. When a choice leads to a dead end, you undo it and try the next choice. It is systematic trial and error, so no possibility is missed and failed ones are never retried.`,
    like: `Solving a maze: take a path, hit a wall, go back to the last turning and try the other way. Mark dead ends in your mind so you never waste time on them again.`
  },
  'subsets': {
    idea: `A subset is any selection of items from a list, including taking none or all of them. With n items there are 2 to the power n subsets (each item: in or out), so generating all of them is exponential - it only works for small n.`,
    like: `Packing a lunch box: for each food item you decide yes or no. With 3 items there are 8 possible boxes: none, each alone, each pair, and all three together.`
  },
  'knapsack': {
    idea: `You have a bag with a weight limit. Each item has a weight and a price (value). Pick which items to take so total price is highest, without crossing the weight limit. Trying all combinations is too slow, so DP remembers the best answer for every capacity.`,
    like: `Shopping with a fixed-size bag: for every possible fullness of the bag, remember the best shopping done so far, and build bigger bags from smaller ones.`
  },
  'lcs': {
    idea: `The longest common subsequence is the longest sequence that appears in the same order in both strings, skipping other characters. Example: ABCDE and ACE share ACE in order. You may skip characters, but kept ones must stay in order.`,
    like: `Two people's daily routines: find the longest same-order part of their habits. You can skip steps in both routines, but the kept steps must appear in the same order.`
  }
  ,
  'lis': {
    idea: `The longest increasing subsequence is the longest list of numbers you can pick - taken in their original order - where each next number is bigger than the previous one. Gaps are allowed; only order and rising values matter.`,
    like: `Picking the longest strictly rising run from a shuffled score list: you may skip scores, but the ones you pick must keep rising and stay in their original order.`
  },
  'coin-change': {
    idea: `Given coin values, find the fewest coins that make a target amount. Coins can be reused unlimited times. Greedy largest-first can fail, so DP tries every coin for every amount and keeps the true minimum.`,
    like: `Paying exactly 6 rupees with coins 1, 3, 4: greedy pays 4+1+1 (3 coins), but 3+3 uses only 2. Checking all options finds the real best, greedy guesses can miss.`
  },
  'grid-dp': {
    idea: `Moving only right or down on a grid, every cell can be reached from the top or from the left. Once you know the best cost (or number of ways) for those two neighbours, the current cell is easy. Fill row by row.`,
    like: `Delivery travel through city blocks where you only move right or down: the cheapest way to reach a crossing is the cheaper of coming from above or from the left.`
  },
  'segment-tree': {
    idea: `A segment tree is a tree built over an array where each node stores the sum (or min/max) of its part of the array. A range query visits just a few nodes that exactly cover your range. An update fixes the nodes on one path. Both take logarithmic (halving) time.`,
    like: `A company org chart: each manager knows the total salary of their whole team. To get one team's total you read a few managers, not every employee.`
  },
  'fenwick-tree': {
    idea: `A Fenwick tree (BIT) is a compact array that stores partial sums, so prefix sums and point updates both take logarithmic time. It uses less memory than a segment tree (n instead of 4n) because it stores fewer, overlapping blocks of sums.`,
    like: `Notebook margin notes: instead of copying the full total on every page, you keep running subtotals at intervals, so any total can be rebuilt from a few notes.`
  },
  'dijkstra': {
    idea: `Dijkstra finds the cheapest travel cost from a start city to all other cities, when all roads have positive lengths. Always expand the closest not-yet-finished city next (using a min-heap). Once a city is expanded with the smallest distance, that distance is final and correct.`,
    like: `Exploring from home with a priority list: always walk to the nearest unexplored place next. When you finally reach a place by the shortest known route, no shorter route can appear later.`
  },
  'bellman-ford': {
    idea: `Like Dijkstra, but roads may have negative lengths (think discounts). It relaxes every road many times: after round k, the best paths using at most k roads are correct. If one extra round still improves a distance, a negative cycle (endless discount loop) exists.`,
    like: `Checking every shortcut again and again: the first pass finds one-road savings, later passes find savings that need two roads, then three, and so on - until nothing improves.`
  },
  'mst': {
    idea: `A minimum spanning tree connects all places with roads so total road length is smallest, with no loops wasted. Any connected network needs at least (places - 1) roads. Prim's grows one tree by the cheapest outgoing road; Kruskal's adds cheapest roads overall while skipping loops.`,
    like: `Connecting villages with cables as cheaply as possible: every village must be connected, total cable as small as possible, and never waste cable in a useless circle.`
  },
  'topological-sort': {
    idea: `Topological order lists tasks so that every task comes after all its prerequisites. It exists only if there is no cycle (circular dependency like A needs B and B needs A). Method: repeatedly take tasks whose prerequisites are all already done.`,
    like: `Getting dressed: socks before shoes, shirt before jacket. A valid order exists unless the clothes depend on each other in a circle - then getting dressed is impossible.`
  },
  'monotonic-stack': {
    idea: `A monotonic stack keeps elements in decreasing (or increasing) order during one sweep. When a bigger element arrives, smaller elements popped can never be the answer for anything to their left - because the bigger element blocks them forever. Each element enters and leaves once: O(n).`,
    like: `People joining a queue in line by height: a taller newcomer makes shorter waiting people irrelevant from the left side, because only the taller person will ever be seen next.`
  },
  'sliding-window-max': {
    idea: `For every window of size k (a moving group of k elements), find its maximum. Rescanning each window is slow. A deque keeps only decreasing candidates: its front is always the current window maximum, expired elements leave the front, smaller blocked elements leave the back.`,
    like: `Keeping the tallest person visible in a moving window: when someone taller arrives, shorter people behind them can never become the tallest while both are in view.`
  },
  'prefix-sum-map': {
    idea: `Prefix sum at position j is the running total from the start up to j. A subarray sums to k exactly when an earlier prefix equals (current prefix - k). Counting those matches with a hash map answers in one pass - even with negative numbers, where sliding window breaks.`,
    like: `A bank balance diary: profit between two dates is just the balance difference. To find stretches totalling exactly k, match pairs of diary entries whose balances differ by exactly k.`
  }
};

export const COMPLEXITIES = {
    'bubble-sort': { time: 'O(n²)', space: 'O(1)', stable: true, inPlace: true },
    'binary-search': { time: 'O(log n)', space: 'O(1)', stable: false, inPlace: true },
    'merge-sort': { time: 'O(n log n)', space: 'O(n)', stable: true, inPlace: false },
    'quick-sort': { time: 'O(n log n) avg, O(n²) worst', space: 'O(log n)', stable: false, inPlace: true },
    'kadane': { time: 'O(n)', space: 'O(1)', stable: false, inPlace: true },
    'two-pointers': { time: 'O(n)', space: 'O(1)', stable: false, inPlace: true },
    'sliding-window': { time: 'O(n)', space: 'O(1)', stable: false, inPlace: true },
    'linear-search': { time: 'O(n)', space: 'O(1)', stable: false, inPlace: true },
    'insertion-sort': { time: 'O(n²) avg, O(n) best', space: 'O(1)', stable: true, inPlace: true },
    'gcd-euclid': { time: 'O(log min(a,b))', space: 'O(1)', stable: false, inPlace: true },
    'sieve-eratosthenes': { time: 'O(n log log n)', space: 'O(n)', stable: false, inPlace: false },
    'bit-operations': { time: 'O(1)', space: 'O(1)', stable: false, inPlace: true },
    'modular-arithmetic': { time: 'O(log exp)', space: 'O(1)', stable: false, inPlace: true },
    'prefix-sums': { time: 'O(n) build, O(1) query', space: 'O(n)', stable: false, inPlace: false },
    'move-zeroes': { time: 'O(n)', space: 'O(1)', stable: true, inPlace: true },
    'longest-substring': { time: 'O(n)', space: 'O(min(m,n))', stable: false, inPlace: false },
    'subarray-sum-k': { time: 'O(n)', space: 'O(n)', stable: false, inPlace: false },
    'lower-upper-bounds': { time: 'O(log n)', space: 'O(1)', stable: false, inPlace: true },
    'rotated-array-search': { time: 'O(log n)', space: 'O(1)', stable: false, inPlace: true },
    'binary-search-answer': { time: 'O(log range × check)', space: 'O(1)', stable: false, inPlace: false },
    'insertion-sort': { time: 'O(n²) avg, O(n) best', space: 'O(1)', stable: true, inPlace: true },
    'recursion-basics': { time: 'O(n)', space: 'O(n) stack', stable: false, inPlace: false },
    'subsets': { time: 'O(n × 2ⁿ)', space: 'O(n)', stable: false, inPlace: false },
    'permutations': { time: 'O(n × n!)', space: 'O(n)', stable: false, inPlace: true },
    'combinations': { time: 'O(k × C(n,k))', space: 'O(k)', stable: false, inPlace: false },
    'backtracking-basics': { time: 'O(branches)', space: 'O(depth)', stable: false, inPlace: false },
    'combination-sum': { time: 'O(target/min)', space: 'O(target/min)', stable: false, inPlace: false },
    'word-search': { time: 'O(mn × 4^L)', space: 'O(L)', stable: false, inPlace: false },
    'singly-linked-list': { time: 'O(n)', space: 'O(1)', stable: false, inPlace: true },
    'doubly-linked-list': { time: 'O(n)', space: 'O(1)', stable: false, inPlace: true },
    'stack-operations': { time: 'O(1)', space: 'O(n)', stable: false, inPlace: false },
    'queue-operations': { time: 'O(1)', space: 'O(n)', stable: false, inPlace: false },
    'deque-operations': { time: 'O(1)', space: 'O(n)', stable: false, inPlace: false },
    'balanced-parentheses': { time: 'O(n)', space: 'O(n)', stable: false, inPlace: false },
    'monotonic-stack': { time: 'O(n)', space: 'O(n)', stable: false, inPlace: false },
    'sliding-window-max': { time: 'O(n)', space: 'O(k)', stable: false, inPlace: false },
    'next-greater-element': { time: 'O(n)', space: 'O(n)', stable: false, inPlace: false },
    'hash-map-basics': { time: 'O(1) avg', space: 'O(n)', stable: false, inPlace: false },
    'frequency-table': { time: 'O(n)', space: 'O(n)', stable: false, inPlace: false },
    'prefix-sum-map': { time: 'O(n)', space: 'O(n)', stable: false, inPlace: false },
    'two-sum': { time: 'O(n)', space: 'O(n)', stable: false, inPlace: false },
    'group-anagrams': { time: 'O(n × m log m)', space: 'O(n)', stable: false, inPlace: false },
    'longest-consecutive': { time: 'O(n)', space: 'O(n)', stable: false, inPlace: false },
    'tree-height-diameter': { time: 'O(n)', space: 'O(h)', stable: false, inPlace: false },
    'tree-balance': { time: 'O(n)', space: 'O(h)', stable: false, inPlace: false },
    'lca': { time: 'O(n)', space: 'O(h)', stable: false, inPlace: false },
    'bst-search-insert': { time: 'O(h)', space: 'O(h)', stable: false, inPlace: true },
    'bst-validate': { time: 'O(n)', space: 'O(h)', stable: false, inPlace: false },
    'bst-kth-smallest': { time: 'O(h + k)', space: 'O(h)', stable: false, inPlace: false },
    'min-heap': { time: 'O(log n)', space: 'O(n)', stable: false, inPlace: false },
    'max-heap': { time: 'O(log n)', space: 'O(n)', stable: false, inPlace: false },
    'priority-queue': { time: 'O(log n)', space: 'O(n)', stable: false, inPlace: false },
    'kth-largest': { time: 'O(n log k)', space: 'O(k)', stable: false, inPlace: false },
    'merge-sorted-lists': { time: 'O(m + n)', space: 'O(1)', stable: false, inPlace: true },
    'merge-sorted-lists-heap': { time: 'O(N log k)', space: 'O(k)', stable: false, inPlace: false },
    'bfs': { time: 'O(V + E)', space: 'O(V)', stable: false, inPlace: false },
    'dfs': { time: 'O(V + E)', space: 'O(V)', stable: false, inPlace: false },
    'connected-components': { time: 'O(V + E)', space: 'O(V)', stable: false, inPlace: false },
    'cycle-detection-graph': { time: 'O(V + E)', space: 'O(V)', stable: false, inPlace: false },
    'topological-sort': { time: 'O(V + E)', space: 'O(V)', stable: false, inPlace: false },
    'dijkstra': { time: 'O(E log V)', space: 'O(V)', stable: false, inPlace: false },
    'disjoint-sets': { time: 'O(α(n))', space: 'O(n)', stable: false, inPlace: false },
    'number-of-islands': { time: 'O(mn)', space: 'O(mn)', stable: false, inPlace: true },
    'course-schedule': { time: 'O(V + E)', space: 'O(V)', stable: false, inPlace: false },
    'greedy-choice': { time: 'O(n log n)', space: 'O(1)', stable: false, inPlace: false },
    'interval-scheduling': { time: 'O(n log n)', space: 'O(n)', stable: false, inPlace: false },
    'meeting-rooms': { time: 'O(n log n)', space: 'O(n)', stable: false, inPlace: false },
    'dp-basics': { time: 'O(n)', space: 'O(n)', stable: false, inPlace: false },
    'memoization': { time: 'O(n)', space: 'O(n)', stable: false, inPlace: false },
    'tabulation': { time: 'O(n)', space: 'O(n)', stable: false, inPlace: false },
    'space-optimization': { time: 'O(n)', space: 'O(1)', stable: false, inPlace: false },
    'climbing-stairs': { time: 'O(n)', space: 'O(1)', stable: false, inPlace: true },
    'house-robber': { time: 'O(n)', space: 'O(1)', stable: false, inPlace: true },
    'coin-change': { time: 'O(n × amount)', space: 'O(amount)', stable: false, inPlace: false },
    'lcs': { time: 'O(mn)', space: 'O(mn)', stable: false, inPlace: false },
    'lis': { time: 'O(n log n)', space: 'O(n)', stable: false, inPlace: false },
    'knapsack': { time: 'O(nW)', space: 'O(W)', stable: false, inPlace: false },
    'grid-dp': { time: 'O(mn)', space: 'O(n)', stable: false, inPlace: false },
    'trie': { time: 'O(L)', space: 'O(nodes)', stable: false, inPlace: false },
    'mst': { time: 'O(E log V)', space: 'O(V + E)', stable: false, inPlace: false },
    'bellman-ford': { time: 'O(VE)', space: 'O(V)', stable: false, inPlace: false },
    'fenwick-tree': { time: 'O(log n)', space: 'O(n)', stable: false, inPlace: false },
    'segment-tree': { time: 'O(log n)', space: 'O(n)', stable: false, inPlace: false },
    'big-o-basics': { time: 'O(1) → O(n²)', space: 'same idea, for memory', stable: false, inPlace: false },
    'amortized-analysis': { time: 'O(1) avg per add', space: 'O(n)', stable: false, inPlace: false },
    'array-traversal': { time: 'O(n)', space: 'O(1)', stable: false, inPlace: true },
    'frequency-count': { time: 'O(n)', space: 'O(u) unique items', stable: false, inPlace: false },
    'matrix-traversal': { time: 'O(m × n)', space: 'O(1)', stable: false, inPlace: true },
    'first-last-occurrence': { time: 'O(log n)', space: 'O(1)', stable: false, inPlace: true },
    'graph-representation': { time: 'O(V + E) to build', space: 'O(V + E)', stable: false, inPlace: false },
    'binary-tree-traversals': { time: 'O(n)', space: 'O(h) call stack', stable: false, inPlace: false },
    'level-order': { time: 'O(n)', space: 'O(w) queue width', stable: false, inPlace: false },
    'heap-operations': { time: 'O(n) build, O(log n) ops', space: 'O(n)', stable: false, inPlace: true },
    'merge-intervals': { time: 'O(n log n)', space: 'O(n)', stable: false, inPlace: false },
    'cycle-detection': { time: 'O(n)', space: 'O(1)', stable: false, inPlace: true },
    'list-reverse': { time: 'O(n)', space: 'O(1)', stable: false, inPlace: true },
    'list-middle': { time: 'O(n)', space: 'O(1)', stable: false, inPlace: true }
  };

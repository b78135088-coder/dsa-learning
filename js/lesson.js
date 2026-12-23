/**
 * DSA Learning Website - Lesson Page Controller
 * Handles topic loading, player integration, and UI updates
 */

import { AnimationPlayer } from './player.js?v=20241223_19';
import { $, $$, createElement, debounce, highlightCode, getPointerColor, makePanelMovable } from './common.js?v=20241223_2';

// Dynamically import syllabus with cache busting
let syllabusModule = null;
async function loadSyllabus() {
  if (!syllabusModule) {
    const module = await import(`./syllabus.js?v=${Date.now()}`);
    syllabusModule = module;
  }
  return syllabusModule;
}

async function getSyllabus() {
  if (!syllabusModule) await loadSyllabus();
  return syllabusModule;
}

// Wrapper functions for backward compatibility
async function getTopic(slug) { return (await getSyllabus()).getTopic(slug); }
async function getOrLoadAlgorithm(slug) { return (await getSyllabus()).getOrLoadAlgorithm(slug); }
async function updateTopicProgress(slug, data) { return (await getSyllabus()).updateTopicProgress(slug, data); }
async function searchTopics(query) { return (await getSyllabus()).searchTopics(query); }

// ========================================
// State
// ========================================

let currentTopic = null;
let player = null;
let currentLanguage = 'java';
let allVarNames = []; // every variable used in this topic, shown from step 1 (— until set)

// ========================================
// DOM Elements (initialized in init)
// ========================================

let els = {};

// ========================================
// Algorithm Code Templates (Multi-language)
// ========================================

const ALGORITHM_CODE = {
  bubbleSort: {
    java: `public class BubbleSort {
    public static void sort(int[] arr) {
        int n = arr.length;
        for (int i = 0; i < n - 1; i++) {
            boolean swapped = false;
            for (int j = 0; j < n - 1 - i; j++) {
                if (arr[j] > arr[j + 1]) {
                    int temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                    swapped = true;
                }
            }
            if (!swapped) break;
        }
    }
}`,
    python: `def bubble_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        swapped = False
        for j in range(n - 1 - i):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True
        if not swapped:
            break
    return arr`,
    cpp: `#include <vector>
using namespace std;

void bubbleSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n - 1; i++) {
        bool swapped = false;
        for (int j = 0; j < n - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {
                swap(arr[j], arr[j + 1]);
                swapped = true;
            }
        }
        if (!swapped) break;
    }
}`,
    javascript: `function bubbleSort(arr) {
    const n = arr.length;
    for (let i = 0; i < n - 1; i++) {
        let swapped = false;
        for (let j = 0; j < n - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                swapped = true;
            }
        }
        if (!swapped) break;
    }
    return arr;
}`
  },
  binarySearch: {
    java: `public class BinarySearch {
    public static int search(int[] arr, int target) {
        int lo = 0, hi = arr.length - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (arr[mid] == target) return mid;
            else if (arr[mid] < target) lo = mid + 1;
            else hi = mid - 1;
        }
        return -1;
    }
}`,
    python: `def binary_search(arr, target):
    lo, hi = 0, len(arr) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`,
    cpp: `#include <vector>
using namespace std;

int binarySearch(vector<int>& arr, int target) {
    int lo = 0, hi = arr.size() - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (arr[mid] == target) return mid;
        else if (arr[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}`,
    javascript: `function binarySearch(arr, target) {
    let lo = 0, hi = arr.length - 1;
    while (lo <= hi) {
        const mid = Math.floor((lo + hi) / 2);
        if (arr[mid] === target) return mid;
        else if (arr[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}`
  },
  mergeSort: {
    java: `public class MergeSort {
    public static void sort(int[] arr) {
        if (arr.length <= 1) return;
        int[] temp = new int[arr.length];
        mergeSort(arr, temp, 0, arr.length - 1);
    }
    private static void mergeSort(int[] arr, int[] temp, int lo, int hi) {
        if (lo >= hi) return;
        int mid = lo + (hi - lo) / 2;
        mergeSort(arr, temp, lo, mid);
        mergeSort(arr, temp, mid + 1, hi);
        merge(arr, temp, lo, mid, hi);
    }
    private static void merge(int[] arr, int[] temp, int lo, int mid, int hi) {
        for (int i = lo; i <= hi; i++) temp[i] = arr[i];
        int i = lo, j = mid + 1, k = lo;
        while (i <= mid && j <= hi) {
            if (temp[i] <= temp[j]) arr[k++] = temp[i++];
            else arr[k++] = temp[j++];
        }
        while (i <= mid) arr[k++] = temp[i++];
    }
}`,
    python: `def merge_sort(arr):
    if len(arr) <= 1:
        return arr
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    return merge(left, right)

def merge(left, right):
    result = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1
    result.extend(left[i:])
    result.extend(right[j:])
    return result`,
    cpp: `#include <vector>
using namespace std;

void merge(vector<int>& arr, int lo, int mid, int hi) {
    vector<int> temp(hi - lo + 1);
    int i = lo, j = mid + 1, k = 0;
    while (i <= mid && j <= hi) {
        if (arr[i] <= arr[j]) temp[k++] = arr[i++];
        else temp[k++] = arr[j++];
    }
    while (i <= mid) temp[k++] = arr[i++];
    while (j <= hi) temp[k++] = arr[j++];
    for (i = 0; i < temp.size(); i++) arr[lo + i] = temp[i];
}

void mergeSort(vector<int>& arr, int lo, int hi) {
    if (lo >= hi) return;
    int mid = lo + (hi - lo) / 2;
    mergeSort(arr, lo, mid);
    mergeSort(arr, mid + 1, hi);
    merge(arr, lo, mid, hi);
}`,
    javascript: `function mergeSort(arr) {
    if (arr.length <= 1) return arr;
    const mid = Math.floor(arr.length / 2);
    const left = mergeSort(arr.slice(0, mid));
    const right = mergeSort(arr.slice(mid));
    return merge(left, right);
}

function merge(left, right) {
    const result = [];
    let i = 0, j = 0;
    while (i < left.length && j < right.length) {
        if (left[i] <= right[j]) result.push(left[i++]);
        else result.push(right[j++]);
    }
    return result.concat(left.slice(i)).concat(right.slice(j));
}`
  },
  quickSort: {
    java: `public class QuickSort {
    public static void sort(int[] arr) {
        quickSort(arr, 0, arr.length - 1);
    }
    private static void quickSort(int[] arr, int lo, int hi) {
        if (lo >= hi) return;
        int pivot = partition(arr, lo, hi);
        quickSort(arr, lo, pivot - 1);
        quickSort(arr, pivot + 1, hi);
    }
    private static int partition(int[] arr, int lo, int hi) {
        int pivot = arr[hi];
        int i = lo - 1;
        for (int j = lo; j < hi; j++) {
            if (arr[j] <= pivot) {
                i++;
                swap(arr, i, j);
            }
        }
        swap(arr, i + 1, hi);
        return i + 1;
    }
    private static void swap(int[] arr, int i, int j) {
        int temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
    }
}`,
    python: `def quick_sort(arr, lo=0, hi=None):
    if hi is None: hi = len(arr) - 1
    if lo >= hi: return
    pivot = partition(arr, lo, hi)
    quick_sort(arr, lo, pivot - 1)
    quick_sort(arr, pivot + 1, hi)

def partition(arr, lo, hi):
    pivot = arr[hi]
    i = lo - 1
    for j in range(lo, hi):
        if arr[j] <= pivot:
            i += 1
            arr[i], arr[j] = arr[j], arr[i]
    arr[i + 1], arr[hi] = arr[hi], arr[i + 1]
    return i + 1`,
    cpp: `#include <vector>
using namespace std;

int partition(vector<int>& arr, int lo, int hi) {
    int pivot = arr[hi];
    int i = lo - 1;
    for (int j = lo; j < hi; j++) {
        if (arr[j] <= pivot) {
            i++;
            swap(arr[i], arr[j]);
        }
    }
    swap(arr[i + 1], arr[hi]);
    return i + 1;
}

void quickSort(vector<int>& arr, int lo, int hi) {
    if (lo >= hi) return;
    int p = partition(arr, lo, hi);
    quickSort(arr, lo, p - 1);
    quickSort(arr, p + 1, hi);
}`,
    javascript: `function quickSort(arr, lo = 0, hi = arr.length - 1) {
    if (lo >= hi) return;
    const p = partition(arr, lo, hi);
    quickSort(arr, lo, p - 1);
    quickSort(arr, p + 1, hi);
}

function partition(arr, lo, hi) {
    const pivot = arr[hi];
    let i = lo - 1;
    for (let j = lo; j < hi; j++) {
        if (arr[j] <= pivot) {
            i++;
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
    }
    [arr[i + 1], arr[hi]] = [arr[hi], arr[i + 1]];
    return i + 1;
}`
  },
  kadane: {
    java: `public class Kadane {
    public static int maxSubarraySum(int[] arr) {
        int maxEndingHere = arr[0];
        int maxSoFar = arr[0];
        for (int i = 1; i < arr.length; i++) {
            maxEndingHere = Math.max(arr[i], maxEndingHere + arr[i]);
            maxSoFar = Math.max(maxSoFar, maxEndingHere);
        }
        return maxSoFar;
    }
}`,
    python: `def max_subarray_sum(arr):
    max_ending_here = max_so_far = arr[0]
    for x in arr[1:]:
        max_ending_here = max(x, max_ending_here + x)
        max_so_far = max(max_so_far, max_ending_here)
    return max_so_far`,
    cpp: `#include <vector>
#include <algorithm>
using namespace std;

int maxSubarraySum(vector<int>& arr) {
    int maxEndingHere = arr[0];
    int maxSoFar = arr[0];
    for (size_t i = 1; i < arr.size(); i++) {
        maxEndingHere = max(arr[i], maxEndingHere + arr[i]);
        maxSoFar = max(maxSoFar, maxEndingHere);
    }
    return maxSoFar;
}`,
    javascript: `function maxSubarraySum(arr) {
    let maxEndingHere = arr[0];
    let maxSoFar = arr[0];
    for (let i = 1; i < arr.length; i++) {
        maxEndingHere = Math.max(arr[i], maxEndingHere + arr[i]);
        maxSoFar = Math.max(maxSoFar, maxEndingHere);
    }
    return maxSoFar;
}`
  },
  twoPointers: {
    java: `public class TwoPointers {
    public static void reverse(int[] arr) {
        int left = 0, right = arr.length - 1;
        while (left < right) {
            int temp = arr[left];
            arr[left] = arr[right];
            arr[right] = temp;
            left++;
            right--;
        }
    }
}`,
    python: `def reverse_array(arr):
    left, right = 0, len(arr) - 1
    while left < right:
        arr[left], arr[right] = arr[right], arr[left]
        left += 1
        right -= 1`,
    cpp: `#include <vector>
using namespace std;

void reverse(vector<int>& arr) {
    int left = 0, right = arr.size() - 1;
    while (left < right) {
        swap(arr[left], arr[right]);
        left++;
        right--;
    }
}`,
    javascript: `function reverseArray(arr) {
    let left = 0, right = arr.length - 1;
    while (left < right) {
        [arr[left], arr[right]] = [arr[right], arr[left]];
        left++;
        right--;
    }
}`
  },
  slidingWindow: {
    java: `public class SlidingWindow {
    public static int maxSumSubarray(int[] arr, int k) {
        int windowSum = 0;
        for (int i = 0; i < k; i++) windowSum += arr[i];
        int maxSum = windowSum;
        for (int i = k; i < arr.length; i++) {
            windowSum += arr[i] - arr[i - k];
            maxSum = Math.max(maxSum, windowSum);
        }
        return maxSum;
    }
}`,
    python: `def max_sum_subarray(arr, k):
    window_sum = sum(arr[:k])
    max_sum = window_sum
    for i in range(k, len(arr)):
        window_sum += arr[i] - arr[i - k]
        max_sum = max(max_sum, window_sum)
    return max_sum`,
    cpp: `#include <vector>
#include <algorithm>
using namespace std;

int maxSumSubarray(vector<int>& arr, int k) {
    int windowSum = 0;
    for (int i = 0; i < k; i++) windowSum += arr[i];
    int maxSum = windowSum;
    for (size_t i = k; i < arr.size(); i++) {
        windowSum += arr[i] - arr[i - k];
        maxSum = max(maxSum, windowSum);
    }
    return maxSum;
}`,
    javascript: `function maxSumSubarray(arr, k) {
    let windowSum = 0;
    for (let i = 0; i < k; i++) windowSum += arr[i];
    let maxSum = windowSum;
    for (let i = k; i < arr.length; i++) {
        windowSum += arr[i] - arr[i - k];
        maxSum = Math.max(maxSum, windowSum);
    }
    return maxSum;
}`
  },
  linearSearch: {
    java: `public class LinearSearch {
    public static int search(int[] arr, int target) {
        for (int i = 0; i < arr.length; i++) {
            if (arr[i] == target) return i;
        }
        return -1;
    }
}`,
    python: `def linear_search(arr, target):
    for i, val in enumerate(arr):
        if val == target:
            return i
    return -1`,
    cpp: `#include <vector>
using namespace std;

int linearSearch(vector<int>& arr, int target) {
    for (size_t i = 0; i < arr.size(); i++) {
        if (arr[i] == target) return i;
    }
    return -1;
}`,
    javascript: `function linearSearch(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) return i;
    }
    return -1;
}`
  },
  insertionSort: {
    java: `public class InsertionSort {
    public static void sort(int[] arr) {
        for (int i = 1; i < arr.length; i++) {
            int key = arr[i];
            int j = i - 1;
            while (j >= 0 && arr[j] > key) {
                arr[j + 1] = arr[j];
                j--;
            }
            arr[j + 1] = key;
        }
    }
}`,
    python: `def insertion_sort(arr):
    for i in range(1, len(arr)):
        key = arr[i]
        j = i - 1
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = key`,
    cpp: `#include <vector>
using namespace std;

void insertionSort(vector<int>& arr) {
    for (size_t i = 1; i < arr.size(); i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}`,
    javascript: `function insertionSort(arr) {
    for (let i = 1; i < arr.length; i++) {
        const key = arr[i];
        let j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}`
  },
  gcdEuclid: {
    java: `public class GCD {
    public static int gcd(int a, int b) {
        while (b != 0) {
            int rem = a % b;
            a = b;
            b = rem;
        }
        return a;
    }
}`,
    python: `def gcd(a, b):
    while b != 0:
        a, b = b, a % b
    return a`,
    cpp: `int gcd(int a, int b) {
    while (b != 0) {
        int rem = a % b;
        a = b;
        b = rem;
    }
    return a;
}`,
    javascript: `function gcd(a, b) {
    while (b !== 0) {
        [a, b] = [b, a % b];
    }
    return a;
}`
  },
  sieveEratosthenes: {
    java: `public class Sieve {
    public static void printPrimes(int n) {
        boolean[] isPrime = new boolean[n + 1];
        Arrays.fill(isPrime, true);
        isPrime[0] = isPrime[1] = false;
        for (int p = 2; p * p <= n; p++) {
            if (isPrime[p]) {
                for (int m = p * p; m <= n; m += p) {
                    isPrime[m] = false;
                }
            }
        }
        for (int i = 2; i <= n; i++) {
            if (isPrime[i]) System.out.print(i + " ");
        }
        System.out.println();
    }
}`,
    python: `def sieve(n):
    is_prime = [True] * (n + 1)
    is_prime[0] = is_prime[1] = False
    for p in range(2, int(n**0.5) + 1):
        if is_prime[p]:
            for m in range(p * p, n + 1, p):
                is_prime[m] = False
    return [i for i in range(2, n + 1) if is_prime[i]]`,
    cpp: `#include <vector>
#include <iostream>
using namespace std;

void sieve(int n) {
    vector<bool> isPrime(n + 1, true);
    isPrime[0] = isPrime[1] = false;
    for (int p = 2; p * p <= n; p++) {
        if (isPrime[p]) {
            for (int m = p * p; m <= n; m += p)
                isPrime[m] = false;
        }
    }
    for (int i = 2; i <= n; i++)
        if (isPrime[i]) cout << i << " ";
    cout << endl;
}`,
    javascript: `function sieve(n) {
    const isPrime = new Array(n + 1).fill(true);
    isPrime[0] = isPrime[1] = false;
    for (let p = 2; p * p <= n; p++) {
        if (isPrime[p]) {
            for (let m = p * p; m <= n; m += p)
                isPrime[m] = false;
        }
    }
    return Array.from({length: n + 1}, (_, i) => i).filter(i => isPrime[i]);
}`
  },
  bitOperations: {
    java: `public class BitOps {
    public static int countSetBits(int n) {
        int count = 0;
        while (n != 0) {
            n &= (n - 1);
            count++;
        }
        return count;
    }
    public static boolean isPowerOfTwo(int n) {
        return n > 0 && (n & (n - 1)) == 0;
    }
}`,
    python: `def count_set_bits(n):
    count = 0
    while n:
        n &= n - 1
        count += 1
    return count

def is_power_of_two(n):
    return n > 0 and (n & (n - 1)) == 0`,
    cpp: `#include <iostream>
using namespace std;

int countSetBits(int n) {
    int count = 0;
    while (n) {
        n &= (n - 1);
        count++;
    }
    return count;
}`,
    javascript: `function countSetBits(n) {
    let count = 0;
    while (n) {
        n &= n - 1;
        count++;
    }
    return count;
}`
  },
  modularArithmetic: {
    java: `public class ModularArithmetic {
    public static long powMod(long base, long exp, long mod) {
        long result = 1;
        base %= mod;
        while (exp > 0) {
            if ((exp & 1) == 1) result = (result * base) % mod;
            base = (base * base) % mod;
            exp >>= 1;
        }
        return result;
    }
}`,
    python: `def pow_mod(base, exp, mod):
    result = 1
    base %= mod
    while exp > 0:
        if exp & 1:
            result = (result * base) % mod
        base = (base * base) % mod
        exp >>= 1
    return result`,
    cpp: `long long powMod(long long base, long long exp, long long mod) {
    long long result = 1;
    base %= mod;
    while (exp > 0) {
        if (exp & 1) result = (result * base) % mod;
        base = (base * base) % mod;
        exp >>= 1;
    }
    return result;
}`,
    javascript: `function powMod(base, exp, mod) {
    let result = 1;
    base %= mod;
    while (exp > 0) {
        if (exp & 1) result = (result * base) % mod;
        base = (base * base) % mod;
        exp >>= 1;
    }
    return result;
}`
  },
  prefixSums: {
    java: `public class PrefixSums {
    public static int rangeSum(int[] prefix, int l, int r) {
        return prefix[r + 1] - prefix[l];
    }
    public static int[] buildPrefix(int[] arr) {
        int[] prefix = new int[arr.length + 1];
        for (int i = 0; i < arr.length; i++) {
            prefix[i + 1] = prefix[i] + arr[i];
        }
        return prefix;
    }
}`,
    python: `def build_prefix(arr):
    prefix = [0]
    for x in arr:
        prefix.append(prefix[-1] + x)
    return prefix

def range_sum(prefix, l, r):
    return prefix[r + 1] - prefix[l]`,
    cpp: `#include <vector>
using namespace std;

vector<int> buildPrefix(const vector<int>& arr) {
    vector<int> prefix(arr.size() + 1, 0);
    for (size_t i = 0; i < arr.size(); i++)
        prefix[i + 1] = prefix[i] + arr[i];
    return prefix;
}

int rangeSum(const vector<int>& prefix, int l, int r) {
    return prefix[r + 1] - prefix[l];
}`,
    javascript: `function buildPrefix(arr) {
    const prefix = [0];
    for (const x of arr) prefix.push(prefix[prefix.length - 1] + x);
    return prefix;
}

function rangeSum(prefix, l, r) {
    return prefix[r + 1] - prefix[l];
}`
  },
  recursionBasics: {
    java: `public class RecursionBasics {
    public static int factorial(int n) {
        if (n <= 1) return 1;
        return n * factorial(n - 1);
    }
    public static int fib(int n) {
        if (n <= 1) return n;
        return fib(n - 1) + fib(n - 2);
    }
}`,
    python: `def factorial(n):
    if n <= 1: return 1
    return n * factorial(n - 1)

def fib(n):
    if n <= 1: return n
    return fib(n - 1) + fib(n - 2)`,
    cpp: `int factorial(int n) { return n <= 1 ? 1 : n * factorial(n - 1); }
int fib(int n) { return n <= 1 ? n : fib(n - 1) + fib(n - 2); }`,
    javascript: `function factorial(n) { return n <= 1 ? 1 : n * factorial(n - 1); }
function fib(n) { return n <= 1 ? n : fib(n - 1) + fib(n - 2); }`
  },
  subsets: {
    java: `public class Subsets {
    public static List<List<Integer>> subsets(int[] nums) {
        List<List<Integer>> result = new ArrayList<>();
        backtrack(nums, 0, new ArrayList<>(), result);
        return result;
    }
    private static void backtrack(int[] nums, int start, List<Integer> current, List<List<Integer>> result) {
        result.add(new ArrayList<>(current));
        for (int i = start; i < nums.length; i++) {
            current.add(nums[i]);
            backtrack(nums, i + 1, current, result);
            current.remove(current.size() - 1);
        }
    }
}`,
    python: `def subsets(nums):
    result = []
    def backtrack(start, current):
        result.append(current[:])
        for i in range(start, len(nums)):
            current.append(nums[i])
            backtrack(i + 1, current)
            current.pop()
    backtrack(0, [])
    return result`,
    cpp: `#include <vector>
using namespace std;

void backtrack(const vector<int>& nums, int start, vector<int>& current, vector<vector<int>>& result) {
    result.push_back(current);
    for (int i = start; i < nums.size(); i++) {
        current.push_back(nums[i]);
        backtrack(nums, i + 1, current, result);
        current.pop_back();
    }
}

vector<vector<int>> subsets(vector<int>& nums) {
    vector<vector<int>> result;
    vector<int> current;
    backtrack(nums, 0, current, result);
    return result;
}`,
    javascript: `function subsets(nums) {
    const result = [];
    function backtrack(start, current) {
        result.push([...current]);
        for (let i = start; i < nums.length; i++) {
            current.push(nums[i]);
            backtrack(i + 1, current);
            current.pop();
        }
    }
    backtrack(0, []);
    return result;
}`
  },
  permutations: {
    java: `public class Permutations {
    public static List<List<Integer>> permute(int[] nums) {
        List<List<Integer>> result = new ArrayList<>();
        backtrack(nums, 0, result);
        return result;
    }
    private static void backtrack(int[] nums, int start, List<List<Integer>> result) {
        if (start == nums.length) {
            result.add(new ArrayList<>(Arrays.asList(nums)));
            return;
        }
        for (int i = start; i < nums.length; i++) {
            swap(nums, start, i);
            backtrack(nums, start + 1, result);
            swap(nums, start, i);
        }
    }
    private static void swap(int[] a, int i, int j) {
        int temp = a[i];
        a[i] = a[j];
        a[j] = temp;
    }
}`,
    python: `def permute(nums):
    result = []
    def backtrack(start):
        if start == len(nums):
            result.append(nums[:])
            return
        for i in range(start, len(nums)):
            nums[start], nums[i] = nums[i], nums[start]
            backtrack(start + 1)
            nums[start], nums[i] = nums[i], nums[start]
    backtrack(0)
    return result`,
    cpp: `#include <vector>
#include <algorithm>
using namespace std;

void backtrack(vector<int>& nums, int start, vector<vector<int>>& result) {
    if (start == nums.size()) {
        result.push_back(nums);
        return;
    }
    for (int i = start; i < nums.size(); i++) {
        swap(nums[start], nums[i]);
        backtrack(nums, start + 1, result);
        swap(nums[start], nums[i]);
    }
}

vector<vector<int>> permute(vector<int>& nums) {
    vector<vector<int>> result;
    backtrack(nums, 0, result);
    return result;
}`,
    javascript: `function permute(nums) {
    const result = [];
    function backtrack(start) {
        if (start === nums.length) {
            result.push([...nums]);
            return;
        }
        for (let i = start; i < nums.length; i++) {
            [nums[start], nums[i]] = [nums[i], nums[start]];
            backtrack(start + 1);
            [nums[start], nums[i]] = [nums[i], nums[start]];
        }
    }
    backtrack(0);
    return result;
}`
  },
  combinations: {
    java: `public class Combinations {
    public static List<List<Integer>> combine(int n, int k) {
        List<List<Integer>> result = new ArrayList<>();
        backtrack(n, k, 1, new ArrayList<>(), result);
        return result;
    }
    private static void backtrack(int n, int k, int start, List<Integer> current, List<List<Integer>> result) {
        if (current.size() == k) {
            result.add(new ArrayList<>(current));
            return;
        }
        for (int i = start; i <= n; i++) {
            current.add(i);
            backtrack(n, k, i + 1, current, result);
            current.remove(current.size() - 1);
        }
    }
}`,
    python: `def combine(n, k):
    result = []
    def backtrack(start, current):
        if len(current) == k:
            result.append(current[:])
            return
        for i in range(start, n + 1):
            current.append(i)
            backtrack(i + 1, current)
            current.pop()
    backtrack(1, [])
    return result`,
    cpp: `#include <vector>
using namespace std;

void backtrack(int n, int k, int start, vector<int>& current, vector<vector<int>>& result) {
    if (current.size() == k) {
        result.push_back(current);
        return;
    }
    for (int i = start; i <= n; i++) {
        current.push_back(i);
        backtrack(n, k, i + 1, current, result);
        current.pop_back();
    }
}

vector<vector<int>> combine(int n, int k) {
    vector<vector<int>> result;
    vector<int> current;
    backtrack(n, k, 1, current, result);
    return result;
}`,
    javascript: `function combine(n, k) {
    const result = [];
    function backtrack(start, current) {
        if (current.length === k) {
            result.push([...current]);
            return;
        }
        for (let i = start; i <= n; i++) {
            current.push(i);
            backtrack(i + 1, current);
            current.pop();
        }
    }
    backtrack(1, []);
    return result;
}`
  },
  backtrackingBasics: {
    java: `public class BacktrackingBasics {
    // Template: Choose -> Explore -> Unchoose
    public static void backtrack(int[] choices, List<Integer> path, List<List<Integer>> result) {
        if (isComplete(path)) {
            result.add(new ArrayList<>(path));
            return;
        }
        for (int choice : getChoices(choices, path)) {
            path.add(choice);
            backtrack(choices, path, result);
            path.remove(path.size() - 1); // unchoose
        }
    }
}`,
    python: `def backtrack(choices, path, result):
    if is_complete(path):
        result.append(path[:])
        return
    for choice in get_choices(choices, path):
        path.append(choice)
        backtrack(choices, path, result)
        path.pop()  # unchoose`,
    cpp: `void backtrack(vector<int>& choices, vector<int>& path, vector<vector<int>>& result) {
    if (isComplete(path)) {
        result.push_back(path);
        return;
    }
    for (int choice : getChoices(choices, path)) {
        path.push_back(choice);
        backtrack(choices, path, result);
        path.pop_back(); // unchoose
    }
}`,
    javascript: `function backtrack(choices, path, result) {
    if (isComplete(path)) {
        result.push([...path]);
        return;
    }
    for (const choice of getChoices(choices, path)) {
        path.push(choice);
        backtrack(choices, path, result);
        path.pop(); // unchoose
    }
}`
  },
  combinationSum: {
    java: `public class CombinationSum {
    public static List<List<Integer>> combinationSum(int[] candidates, int target) {
        List<List<Integer>> result = new ArrayList<>();
        Arrays.sort(candidates);
        backtrack(candidates, target, 0, new ArrayList<>(), result);
        return result;
    }
    private static void backtrack(int[] candidates, int target, int start, List<Integer> path, List<List<Integer>> result) {
        if (target == 0) {
            result.add(new ArrayList<>(path));
            return;
        }
        for (int i = start; i < candidates.length; i++) {
            if (candidates[i] > target) break;
            path.add(candidates[i]);
            backtrack(candidates, target - candidates[i], i, path, result);
            path.remove(path.size() - 1);
        }
    }
}`,
    python: `def combination_sum(candidates, target):
    candidates.sort()
    result = []
    def backtrack(start, path, remaining):
        if remaining == 0:
            result.append(path[:])
            return
        for i in range(start, len(candidates)):
            if candidates[i] > remaining: break
            path.append(candidates[i])
            backtrack(i, path, remaining - candidates[i])
            path.pop()
    backtrack(0, [], target)
    return result`,
    cpp: `#include <vector>
#include <algorithm>
using namespace std;

void backtrack(const vector<int>& candidates, int target, int start, vector<int>& path, vector<vector<int>>& result) {
    if (target == 0) {
        result.push_back(path);
        return;
    }
    for (int i = start; i < candidates.size(); i++) {
        if (candidates[i] > target) break;
        path.push_back(candidates[i]);
        backtrack(candidates, target - candidates[i], i, path, result);
        path.pop_back();
    }
}

vector<vector<int>> combinationSum(vector<int>& candidates, int target) {
    sort(candidates.begin(), candidates.end());
    vector<vector<int>> result;
    vector<int> path;
    backtrack(candidates, target, 0, path, result);
    return result;
}`,
    javascript: `function combinationSum(candidates, target) {
    candidates.sort((a, b) => a - b);
    const result = [];
    function backtrack(start, path, remaining) {
        if (remaining === 0) {
            result.push([...path]);
            return;
        }
        for (let i = start; i < candidates.length; i++) {
            if (candidates[i] > remaining) break;
            path.push(candidates[i]);
            backtrack(i, path, remaining - candidates[i]);
            path.pop();
        }
    }
    backtrack(0, [], target);
    return result;
}`
  },
  wordSearch: {
    java: `public class WordSearch {
    public static boolean exist(char[][] board, String word) {
        int rows = board.length, cols = board[0].length;
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (dfs(board, word, 0, r, c)) return true;
            }
        }
        return false;
    }
    private static boolean dfs(char[][] board, String word, int idx, int r, int c) {
        if (idx == word.length()) return true;
        if (r < 0 || r >= board.length || c < 0 || c >= board[0].length || board[r][c] != word.charAt(idx))
            return false;
        char temp = board[r][c];
        board[r][c] = '#';
        int[] dr = {0, 1, 0, -1}, dc = {1, 0, -1, 0};
        for (int i = 0; i < 4; i++) {
            if (dfs(board, word, idx + 1, r + dr[i], c + dc[i])) return true;
        }
        board[r][c] = temp;
        return false;
    }
}`,
    python: `def exist(board, word):
    rows, cols = len(board), len(board[0])
    def dfs(r, c, idx):
        if idx == len(word): return True
        if r < 0 or r >= rows or c < 0 or c >= cols or board[r][c] != word[idx]:
            return False
        temp = board[r][c]
        board[r][c] = '#'
        for dr, dc in [(0,1),(1,0),(0,-1),(-1,0)]:
            if dfs(r + dr, c + dc, idx + 1): return True
        board[r][c] = temp
        return False
    for r in range(rows):
        for c in range(cols):
            if dfs(r, c, 0): return True
    return False`,
    cpp: `#include <vector>
#include <string>
using namespace std;

bool dfs(vector<vector<char>>& board, const string& word, int idx, int r, int c) {
    if (idx == word.size()) return true;
    if (r < 0 || r >= board.size() || c < 0 || c >= board[0].size() || board[r][c] != word[idx])
        return false;
    char temp = board[r][c];
    board[r][c] = '#';
    int dr[4] = {0, 1, 0, -1}, dc[4] = {1, 0, -1, 0};
    for (int i = 0; i < 4; i++)
        if (dfs(board, word, idx + 1, r + dr[i], c + dc[i])) return true;
    board[r][c] = temp;
    return false;
}

bool exist(vector<vector<char>>& board, string word) {
    for (int r = 0; r < board.size(); r++)
        for (int c = 0; c < board[0].size(); c++)
            if (dfs(board, word, 0, r, c)) return true;
    return false;
}`,
    javascript: `function exist(board, word) {
    const rows = board.length, cols = board[0].length;
    function dfs(r, c, idx) {
        if (idx === word.length) return true;
        if (r < 0 || r >= rows || c < 0 || c >= cols || board[r][c] !== word[idx]) return false;
        const temp = board[r][c];
        board[r][c] = '#';
        for (const [dr, dc] of [[0,1],[1,0],[0,-1],[-1,0]]) {
            if (dfs(r + dr, c + dc, idx + 1)) return true;
        }
        board[r][c] = temp;
        return false;
    }
    for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++)
            if (dfs(r, c, 0)) return true;
    return false;
}`
  },
  singlyLinkedList: {
    java: `public class SinglyLinkedList {
    static class ListNode {
        int val;
        ListNode next;
        ListNode(int val) { this.val = val; }
    }
    public static ListNode reverse(ListNode head) {
        ListNode prev = null;
        ListNode curr = head;
        while (curr != null) {
            ListNode next = curr.next;
            curr.next = prev;
            prev = curr;
            curr = next;
        }
        return prev;
    }
    public static ListNode findMiddle(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        return slow;
    }
    public static boolean hasCycle(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) return true;
        }
        return false;
    }
}`,
    python: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def reverse_list(head):
    prev, curr = None, head
    while curr:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    return prev

def find_middle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    return slow

def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow == fast: return True
    return False`,
    cpp: `struct ListNode {
    int val;
    ListNode* next;
    ListNode(int v) : val(v), next(nullptr) {}
};

ListNode* reverseList(ListNode* head) {
    ListNode* prev = nullptr;
    ListNode* curr = head;
    while (curr) {
        ListNode* next = curr->next;
        curr->next = prev;
        prev = curr;
        curr = next;
    }
    return prev;
}

ListNode* findMiddle(ListNode* head) {
    ListNode* slow = head;
    ListNode* fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
    }
    return slow;
}

bool hasCycle(ListNode* head) {
    ListNode* slow = head;
    ListNode* fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) return true;
    }
    return false;
}`,
    javascript: `class ListNode {
    constructor(val = 0, next = null) {
        this.val = val;
        this.next = next;
    }
}

function reverseList(head) {
    let prev = null, curr = head;
    while (curr) {
        const next = curr.next;
        curr.next = prev;
        prev = curr;
        curr = next;
    }
    return prev;
}

function findMiddle(head) {
    let slow = head, fast = head;
    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
    }
    return slow;
}

function hasCycle(head) {
    let slow = head, fast = head;
    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow === fast) return true;
    }
    return false;
}`
  },
  doublyLinkedList: {
    java: `public class DoublyLinkedList {
    static class Node {
        int val;
        Node prev, next;
        Node(int val) { this.val = val; }
    }
    public static void addFirst(Node head, int val) {
        Node node = new Node(val);
        node.next = head;
        if (head != null) head.prev = node;
    }
    public static void addLast(Node tail, int val) {
        Node node = new Node(val);
        node.prev = tail;
        if (tail != null) tail.next = node;
    }
}`,
    python: `class Node:
    def __init__(self, val=0, prev=None, next=None):
        self.val = val
        self.prev = prev
        self.next = next

def add_first(head, val):
    node = Node(val)
    node.next = head
    if head: head.prev = node
    return node

def add_last(tail, val):
    node = Node(val)
    node.prev = tail
    if tail: tail.next = node
    return node`,
    cpp: `struct Node {
    int val;
    Node* prev;
    Node* next;
    Node(int v) : val(v), prev(nullptr), next(nullptr) {}
};

Node* addFirst(Node* head, int val) {
    Node* node = new Node(val);
    node->next = head;
    if (head) head->prev = node;
    return node;
}

Node* addLast(Node* tail, int val) {
    Node* node = new Node(val);
    node->prev = tail;
    if (tail) tail->next = node;
    return node;
}`,
    javascript: `class Node {
    constructor(val = 0, prev = null, next = null) {
        this.val = val;
        this.prev = prev;
        this.next = next;
    }
}

function addFirst(head, val) {
    const node = new Node(val);
    node.next = head;
    if (head) head.prev = node;
    return node;
}

function addLast(tail, val) {
    const node = new Node(val);
    node.prev = tail;
    if (tail) tail.next = node;
    return node;
}`
  },
  stackOperations: {
    java: `public class StackOps {
    public static void main(String[] args) {
        Deque<Integer> stack = new ArrayDeque<>();
        stack.push(1);
        stack.push(2);
        stack.push(3);
        System.out.println(stack.peek()); // 3
        stack.pop();
        System.out.println(stack.peek()); // 2
    }
}`,
    python: `stack = []
stack.append(1)
stack.append(2)
stack.append(3)
print(stack[-1])  # 3
stack.pop()
print(stack[-1])  # 2`,
    cpp: `#include <stack>
#include <iostream>
using namespace std;

int main() {
    stack<int> s;
    s.push(1);
    s.push(2);
    s.push(3);
    cout << s.top() << endl; // 3
    s.pop();
    cout << s.top() << endl; // 2
    return 0;
}`,
    javascript: `const stack = [];
stack.push(1);
stack.push(2);
stack.push(3);
console.log(stack[stack.length - 1]); // 3
stack.pop();
console.log(stack[stack.length - 1]); // 2`
  },
  queueOperations: {
    java: `public class QueueOps {
    public static void main(String[] args) {
        Deque<Integer> queue = new ArrayDeque<>();
        queue.offer(1);
        queue.offer(2);
        queue.offer(3);
        System.out.println(queue.peek()); // 1
        queue.poll();
        System.out.println(queue.peek()); // 2
    }
}`,
    python: `from collections import deque
queue = deque()
queue.append(1)
queue.append(2)
queue.append(3)
print(queue[0])  # 1
queue.popleft()
print(queue[0])  # 2`,
    cpp: `#include <queue>
#include <iostream>
using namespace std;

int main() {
    queue<int> q;
    q.push(1);
    q.push(2);
    q.push(3);
    cout << q.front() << endl; // 1
    q.pop();
    cout << q.front() << endl; // 2
    return 0;
}`,
    javascript: `const queue = [];
queue.push(1);
queue.push(2);
queue.push(3);
console.log(queue[0]); // 1
queue.shift();
console.log(queue[0]); // 2`
  },
  dequeOperations: {
    java: `public class DequeOps {
    public static void main(String[] args) {
        Deque<Integer> deque = new ArrayDeque<>();
        deque.addFirst(1);
        deque.addLast(2);
        deque.addFirst(3);
        System.out.println(deque.removeFirst()); // 3
        System.out.println(deque.removeLast());  // 2
    }
}`,
    python: `from collections import deque
d = deque()
d.appendleft(1)
d.append(2)
d.appendleft(3)
print(d.popleft())  # 3
print(d.pop())      # 2`,
    cpp: `#include <deque>
#include <iostream>
using namespace std;

int main() {
    deque<int> d;
    d.push_front(1);
    d.push_back(2);
    d.push_front(3);
    cout << d.front() << endl; d.pop_front();
    cout << d.back() << endl; d.pop_back();
    return 0;
}`,
    javascript: `const deque = [];
deque.unshift(1);
deque.push(2);
deque.unshift(3);
console.log(deque.shift()); // 3
console.log(deque.pop());   // 2`
  },
  balancedParentheses: {
    java: `public class BalancedParentheses {
    public static boolean isValid(String s) {
        Deque<Character> stack = new ArrayDeque<>();
        for (char c : s.toCharArray()) {
            if (c == '(' || c == '{' || c == '[') stack.push(c);
            else if (c == ')' && (stack.isEmpty() || stack.pop() != '(')) return false;
            else if (c == '}' && (stack.isEmpty() || stack.pop() != '{')) return false;
            else if (c == ']' && (stack.isEmpty() || stack.pop() != '[')) return false;
        }
        return stack.isEmpty();
    }
}`,
    python: `def is_valid(s):
    stack = []
    mapping = {')': '(', '}': '{', ']': '['}
    for c in s:
        if c in '({[':
            stack.append(c)
        elif not stack or stack.pop() != mapping[c]:
            return False
    return not stack`,
    cpp: `#include <stack>
#include <string>
using namespace std;

bool isValid(string s) {
    stack<char> st;
    for (char c : s) {
        if (c == '(' || c == '{' || c == '[') st.push(c);
        else if (c == ')' && (st.empty() || st.top() != '(')) return false;
        else if (c == '}' && (st.empty() || st.top() != '{')) return false;
        else if (c == ']' && (st.empty() || st.top() != '[')) return false;
    }
    return st.empty();
}`,
    javascript: `function isValid(s) {
    const stack = [];
    const map = {')': '(', '}': '{', ']': '['};
    for (const c of s) {
        if ('({['.includes(c)) stack.push(c);
        else if (!stack.length || stack.pop() !== mapping[c]) return false;
    }
    return stack.length === 0;
}`
  },
  monotonicStack: {
    java: `public class MonotonicStack {
    public static int[] nextGreater(int[] arr) {
        int n = arr.length;
        int[] result = new int[n];
        Arrays.fill(result, -1);
        Deque<Integer> stack = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            while (!stack.isEmpty() && arr[stack.peek()] < arr[i]) {
                result[stack.pop()] = arr[i];
            }
            stack.push(i);
        }
        return result;
    }
}`,
    python: `def next_greater(arr):
    n = len(arr)
    result = [-1] * n
    stack = []
    for i, val in enumerate(arr):
        while stack and arr[stack[-1]] < val:
            result[stack.pop()] = val
        stack.append(i)
    return result`,
    cpp: `#include <vector>
#include <stack>
using namespace std;

vector<int> nextGreater(vector<int>& arr) {
    int n = arr.size();
    vector<int> result(n, -1);
    stack<int> st;
    for (int i = 0; i < n; i++) {
        while (!st.empty() && arr[st.top()] < arr[i]) {
            result[st.top()] = arr[i];
            st.pop();
        }
        st.push(i);
    }
    return result;
}`,
    javascript: `function nextGreater(arr) {
    const n = arr.length;
    const result = new Array(n).fill(-1);
    const stack = [];
    for (let i = 0; i < n; i++) {
        while (stack.length && arr[stack[stack.length - 1]] < arr[i]) {
            result[stack.pop()] = arr[i];
        }
        stack.push(i);
    }
    return result;
}`
  },
  slidingWindowMax: {
    java: `public class SlidingWindowMax {
    public static int[] maxSlidingWindow(int[] nums, int k) {
        Deque<Integer> deque = new ArrayDeque<>();
        int[] result = new int[nums.length - k + 1];
        for (int i = 0; i < nums.length; i++) {
            while (!deque.isEmpty() && deque.peekFirst() <= i - k)
                deque.pollFirst();
            while (!deque.isEmpty() && nums[deque.peekLast()] < nums[i])
                deque.pollLast();
            deque.offerLast(i);
            if (i >= k - 1) result[i - k + 1] = nums[deque.peekFirst()];
        }
        return result;
    }
}`,
    python: `from collections import deque
def max_sliding_window(nums, k):
    dq = deque()
    result = []
    for i, val in enumerate(nums):
        while dq and dq[0] <= i - k: dq.popleft()
        while dq and nums[dq[-1]] < val: dq.pop()
        dq.append(i)
        if i >= k - 1: result.append(nums[dq[0]])
    return result`,
    cpp: `#include <vector>
#include <deque>
using namespace std;

vector<int> maxSlidingWindow(vector<int>& nums, int k) {
    deque<int> dq;
    vector<int> result;
    for (int i = 0; i < nums.size(); i++) {
        while (!dq.empty() && dq.front() <= i - k) dq.pop_front();
        while (!dq.empty() && nums[dq.back()] < nums[i]) dq.pop_back();
        dq.push_back(i);
        if (i >= k - 1) result.push_back(nums[dq.front()]);
    }
    return result;
}`,
    javascript: `function maxSlidingWindow(nums, k) {
    const dq = [];
    const result = [];
    for (let i = 0; i < nums.length; i++) {
        while (dq.length && dq[0] <= i - k) dq.shift();
        while (dq.length && nums[dq[dq.length - 1]] < nums[i]) dq.pop();
        dq.push(i);
        if (i >= k - 1) result.push(nums[dq[0]]);
    }
    return result;
}`
  },
  nextGreaterElement: {
    java: `public class NextGreaterElement {
    public static int[] nextGreater(int[] nums) {
        int n = nums.length;
        int[] result = new int[n];
        Arrays.fill(result, -1);
        Deque<Integer> stack = new ArrayDeque<>();
        for (int i = 2 * n - 1; i >= 0; i--) {
            while (!stack.isEmpty() && nums[stack.peek()] <= nums[i % n])
                stack.pop();
            if (i < n) result[i] = stack.isEmpty() ? -1 : nums[stack.peek()];
            stack.push(i % n);
        }
        return result;
    }
}`,
    python: `def next_greater_circular(nums):
    n = len(nums)
    result = [-1] * n
    stack = []
    for i in range(2 * n - 1, -1, -1):
        while stack and nums[stack[-1]] <= nums[i % n]:
            stack.pop()
        if i < n:
            result[i] = nums[stack[-1]] if stack else -1
        stack.append(i % n)
    return result`,
    cpp: `#include <vector>
#include <stack>
using namespace std;

vector<int> nextGreater(vector<int>& nums) {
    int n = nums.size();
    vector<int> result(n, -1);
    stack<int> st;
    for (int i = 2 * n - 1; i >= 0; i--) {
        while (!st.empty() && nums[st.top()] <= nums[i % n]) st.pop();
        if (i < n) result[i] = st.empty() ? -1 : nums[st.top()];
        st.push(i % n);
    }
    return result;
}`,
    javascript: `function nextGreaterCircular(nums) {
    const n = nums.length;
    const result = new Array(n).fill(-1);
    const stack = [];
    for (let i = 2 * n - 1; i >= 0; i--) {
        while (stack.length && nums[stack[stack.length - 1]] <= nums[i % n]) stack.pop();
        if (i < n) result[i] = stack.length ? nums[stack[stack.length - 1]] : -1;
        stack.push(i % n);
    }
    return result;
}`
  },
  hashMapBasics: {
    java: `public class HashMapBasics {
    public static void main(String[] args) {
        Map<String, Integer> map = new HashMap<>();
        map.put("apple", 1);
        map.put("banana", 2);
        System.out.println(map.get("apple")); // 1
        map.put("apple", 3);
        System.out.println(map.get("apple")); // 3
    }
}`,
    python: `d = {}
d["apple"] = 1
d["banana"] = 2
print(d["apple"])  # 1
d["apple"] = 3
print(d["apple"])  # 3`,
    cpp: `#include <unordered_map>
#include <iostream>
using namespace std;

int main() {
    unordered_map<string, int> mp;
    mp["apple"] = 1;
    mp["banana"] = 2;
    cout << mp["apple"] << endl; // 1
    mp["apple"] = 3;
    cout << mp["apple"] << endl; // 3
    return 0;
}`,
    javascript: `const map = new Map();
map.set("apple", 1);
map.set("banana", 2);
console.log(map.get("apple")); // 1
map.set("apple", 3);
console.log(map.get("apple")); // 3`
  },
  frequencyTable: {
    java: `public class FrequencyTable {
    public static Map<Integer, Integer> count(int[] arr) {
        Map<Integer, Integer> freq = new HashMap<>();
        for (int x : arr) freq.merge(x, 1, Integer::sum);
        return freq;
    }
}`,
    python: `from collections import Counter
def count_freq(arr):
    return Counter(arr)`,
    cpp: `#include <unordered_map>
#include <vector>
using namespace std;

unordered_map<int, int> countFreq(const vector<int>& arr) {
    unordered_map<int, int> freq;
    for (int x : arr) freq[x]++;
    return freq;
}`,
    javascript: `function countFreq(arr) {
    const freq = new Map();
    for (const x of arr) freq.set(x, (freq.get(x) || 0) + 1);
    return freq;
}`
  },
  prefixSumMap: {
    java: `public class PrefixSumMap {
    public static int subarraySum(int[] nums, int k) {
        Map<Integer, Integer> count = new HashMap<>();
        count.put(0, 1);
        int sum = 0, result = 0;
        for (int x : nums) {
            sum += x;
            result += count.getOrDefault(sum - k, 0);
            count.merge(sum, 1, Integer::sum);
        }
        return result;
    }
}`,
    python: `def subarray_sum(nums, k):
    from collections import defaultdict
    count = defaultdict(int)
    count[0] = 1
    total = 0
    result = 0
    for x in nums:
        total += x
        result += count[total - k]
        count[total] += 1
    return result`,
    cpp: `#include <unordered_map>
#include <vector>
using namespace std;

int subarraySum(vector<int>& nums, int k) {
    unordered_map<int, int> count{{0, 1}};
    int sum = 0, result = 0;
    for (int x : nums) {
        sum += x;
        if (count.count(sum - k)) result += count[sum - k];
        count[sum]++;
    }
    return result;
}`,
    javascript: `function subarraySum(nums, k) {
    const count = new Map([[0, 1]]);
    let sum = 0, result = 0;
    for (const x of nums) {
        sum += x;
        if (count.has(sum - k)) result += count.get(sum - k);
        count.set(sum, (count.get(sum) || 0) + 1);
    }
    return result;
}`
  },
  twoSum: {
    java: `public class TwoSum {
    public static int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> map = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int complement = target - nums[i];
            if (map.containsKey(complement))
                return new int[]{map.get(complement), i};
            map.put(nums[i], i);
        }
        return new int[0];
    }
}`,
    python: `def two_sum(nums, target):
    seen = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
    return []`,
    cpp: `#include <vector>
#include <unordered_map>
using namespace std;

vector<int> twoSum(vector<int>& nums, int target) {
    unordered_map<int, int> mp;
    for (int i = 0; i < nums.size(); i++) {
        int complement = target - nums[i];
        if (mp.count(complement)) return {mp[complement], i};
        mp[nums[i]] = i;
    }
    return {};
}`,
    javascript: `function twoSum(nums, target) {
    const seen = new Map();
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        if (seen.has(complement)) return [seen.get(complement), i];
        seen.set(nums[i], i);
    }
    return [];
}`
  },
  groupAnagrams: {
    java: `public class GroupAnagrams {
    public static List<List<String>> groupAnagrams(String[] strs) {
        Map<String, List<String>> groups = new HashMap<>();
        for (String s : strs) {
            char[] chars = s.toCharArray();
            Arrays.sort(chars);
            String key = new String(chars);
            groups.computeIfAbsent(key, k -> new ArrayList<>()).add(s);
        }
        return new ArrayList<>(groups.values());
    }
}`,
    python: `def group_anagrams(strs):
    from collections import defaultdict
    groups = defaultdict(list)
    for s in strs:
        key = ''.join(sorted(s))
        groups[key].append(s)
    return list(groups.values())`,
    cpp: `#include <vector>
#include <string>
#include <unordered_map>
#include <algorithm>
using namespace std;

vector<vector<string>> groupAnagrams(vector<string>& strs) {
    unordered_map<string, vector<string>> groups;
    for (const string& s : strs) {
        string key = s;
        sort(key.begin(), key.end());
        groups[key].push_back(s);
    }
    vector<vector<string>> result;
    for (auto& [_, v] : groups) result.push_back(v);
    return result;
}`,
    javascript: `function groupAnagrams(strs) {
    const groups = new Map();
    for (const s of strs) {
        const key = s.split('').sort().join('');
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push(s);
    }
    return Array.from(groups.values());
}`
  },
  longestConsecutive: {
    java: `public class LongestConsecutive {
    public static int longestConsecutive(int[] nums) {
        Set<Integer> set = new HashSet<>();
        for (int x : nums) set.add(x);
        int longest = 0;
        for (int x : set) {
            if (!set.contains(x - 1)) {
                int y = x + 1;
                while (set.contains(y)) y++;
                longest = Math.max(longest, y - x);
            }
        }
        return longest;
    }
}`,
    python: `def longest_consecutive(nums):
    num_set = set(nums)
    longest = 0
    for x in num_set:
        if x - 1 not in num_set:
            y = x + 1
            while y in num_set: y += 1
            longest = max(longest, y - x)
    return longest`,
    cpp: `#include <unordered_set>
#include <vector>
#include <algorithm>
using namespace std;

int longestConsecutive(vector<int>& nums) {
    unordered_set<int> s(nums.begin(), nums.end());
    int longest = 0;
    for (int x : s) {
        if (!s.count(x - 1)) {
            int y = x + 1;
            while (s.count(y)) y++;
            longest = max(longest, y - x);
        }
    }
    return longest;
}`,
    javascript: `function longestConsecutive(nums) {
    const set = new Set(nums);
    let longest = 0;
    for (const x of set) {
        if (!set.has(x - 1)) {
            let y = x + 1;
            while (set.has(y)) y++;
            longest = Math.max(longest, y - x);
        }
    }
    return longest;
}`
  },
  treeTraversals: {
    java: `public class TreeTraversals {
    static class TreeNode {
        int val; TreeNode left, right;
        TreeNode(int v) { this.val = v; }
    }
    public static List<Integer> inorder(TreeNode root) {
        List<Integer> res = new ArrayList<>();
        inorder(root, res);
        return res;
    }
    private static void inorder(TreeNode node, List<Integer> res) {
        if (node == null) return;
        inorder(node.left, res);
        res.add(node.val);
        inorder(node.right, res);
    }
}`,
    python: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def inorder(root):
    res = []
    def dfs(node):
        if not node: return
        dfs(node.left)
        res.append(node.val)
        dfs(node.right)
    dfs(root)
    return res`,
    cpp: `#include <vector>
using namespace std;

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    TreeNode(int v) : val(v), left(nullptr), right(nullptr) {}
};

void inorder(TreeNode* node, vector<int>& res) {
    if (!node) return;
    inorder(node->left, res);
    res.push_back(node->val);
    inorder(node->right, res);
}

vector<int> inorder(TreeNode* root) {
    vector<int> res;
    inorder(root, res);
    return res;
}`,
    javascript: `class TreeNode {
    constructor(val = 0, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

function inorder(root) {
    const res = [];
    function dfs(node) {
        if (!node) return;
        dfs(node.left);
        res.push(node.val);
        dfs(node.right);
    }
    dfs(root);
    return res;
}`
  },
  levelOrder: {
    java: `public class LevelOrder {
    public static List<List<Integer>> levelOrder(TreeNode root) {
        List<List<Integer>> res = new ArrayList<>();
        if (root == null) return res;
        Queue<TreeNode> q = new LinkedList<>();
        q.offer(root);
        while (!q.isEmpty()) {
            int size = q.size();
            List<Integer> level = new ArrayList<>();
            for (int i = 0; i < size; i++) {
                TreeNode node = q.poll();
                level.add(node.val);
                if (node.left != null) q.offer(node.left);
                if (node.right != null) q.offer(node.right);
            }
            res.add(level);
        }
        return res;
    }
}`,
    python: `from collections import deque
def level_order(root):
    if not root: return []
    q = deque([root])
    res = []
    while q:
        level = []
        for _ in range(len(q)):
            node = q.popleft()
            level.append(node.val)
            if node.left: q.append(node.left)
            if node.right: q.append(node.right)
        res.append(level)
    return res`,
    cpp: `#include <vector>
#include <queue>
using namespace std;

vector<vector<int>> levelOrder(TreeNode* root) {
    vector<vector<int>> res;
    if (!root) return res;
    queue<TreeNode*> q;
    q.push(root);
    while (!q.empty()) {
        int sz = q.size();
        vector<int> level;
        for (int i = 0; i < sz; i++) {
            TreeNode* node = q.front(); q.pop();
            level.push_back(node->val);
            if (node->left) q.push(node->left);
            if (node->right) q.push(node->right);
        }
        res.push_back(level);
    }
    return res;
}`,
    javascript: `function levelOrder(root) {
    if (!root) return [];
    const q = [root];
    const res = [];
    while (q.length) {
        const size = q.length;
        const level = [];
        for (let i = 0; i < size; i++) {
            const node = q.shift();
            level.push(node.val);
            if (node.left) q.push(node.left);
            if (node.right) q.push(node.right);
        }
        res.push(level);
    }
    return res;
}`
  },
  treeHeightDiameter: {
    java: `public class TreeHeightDiameter {
    static class TreeNode { int val; TreeNode left, right; TreeNode(int v) { this.val = v; } }
    public static int height(TreeNode root) {
        if (root == null) return -1;
        return 1 + Math.max(height(root.left), height(root.right));
    }
    static int diameter = 0;
    public static int diameter(TreeNode root) {
        diameter = 0;
        height(root);
        return diameter;
    }
    private static int height(TreeNode node) {
        if (node == null) return -1;
        int lh = height(node.left);
        int rh = height(node.right);
        diameter = Math.max(diameter, 2 + lh + rh);
        return 1 + Math.max(lh, rh);
    }
}`,
    python: `def height(root):
    if not root: return -1
    return 1 + max(height(root.left), height(root.right))

def diameter(root):
    dia = 0
    def h(node):
        nonlocal dia
        if not node: return -1
        lh, rh = h(node.left), h(node.right)
        dia = max(dia, 2 + lh + rh)
        return 1 + max(lh, rh)
    h(root)
    return dia`,
    cpp: `int height(TreeNode* root) {
    if (!root) return -1;
    return 1 + max(height(root->left), height(root->right));
}

int diameter = 0;
int height(TreeNode* node) {
    if (!node) return -1;
    int lh = height(node->left);
    int rh = height(node->right);
    diameter = max(diameter, 2 + lh + rh);
    return 1 + max(lh, rh);
}

int diameter(TreeNode* root) {
    diameter = 0;
    height(root);
    return diameter;
}`,
    javascript: `function height(root) {
    if (!root) return -1;
    return 1 + Math.max(height(root.left), height(root.right));
}

function diameter(root) {
    let dia = 0;
    function h(node) {
        if (!node) return -1;
        const lh = h(node.left);
        const rh = h(node.right);
        dia = Math.max(dia, 2 + lh + rh);
        return 1 + Math.max(lh, rh);
    }
    h(root);
    return dia;
}`
  },
  treeBalance: {
    java: `public class TreeBalance {
    public static boolean isBalanced(TreeNode root) {
        return checkHeight(root) != -1;
    }
    private static int checkHeight(TreeNode node) {
        if (node == null) return 0;
        int lh = checkHeight(node.left);
        if (lh == -1) return -1;
        int rh = checkHeight(node.right);
        if (rh == -1) return -1;
        if (Math.abs(lh - rh) > 1) return -1;
        return 1 + Math.max(lh, rh);
    }
}`,
    python: `def is_balanced(root):
    def check(node):
        if not node: return 0
        lh = check(node.left)
        if lh == -1: return -1
        rh = check(node.right)
        if rh == -1: return -1
        if abs(lh - rh) > 1: return -1
        return 1 + max(lh, rh)
    return check(root) != -1`,
    cpp: `bool isBalanced(TreeNode* root) {
    return checkHeight(root) != -1;
}

int checkHeight(TreeNode* node) {
    if (!node) return 0;
    int lh = checkHeight(node->left);
    if (lh == -1) return -1;
    int rh = checkHeight(node->right);
    if (rh == -1) return -1;
    if (abs(lh - rh) > 1) return -1;
    return 1 + max(lh, rh);
}`,
    javascript: `function isBalanced(root) {
    function check(node) {
        if (!node) return 0;
        const lh = check(node.left);
        if (lh === -1) return -1;
        const rh = check(node.right);
        if (rh === -1) return -1;
        if (Math.abs(lh - rh) > 1) return -1;
        return 1 + Math.max(lh, rh);
    }
    return check(root) !== -1;
}`
  },
  lca: {
    java: `public class LCA {
    public static TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
        if (root == null || root == p || root == q) return root;
        TreeNode left = lowestCommonAncestor(root.left, p, q);
        TreeNode right = lowestCommonAncestor(root.right, p, q);
        if (left != null && right != null) return root;
        return left != null ? left : right;
    }
}`,
    python: `def lca(root, p, q):
    if not root or root == p or root == q: return root
    left = lca(root.left, p, q)
    right = lca(root.right, p, q)
    if left and right: return root
    return left or right`,
    cpp: `TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {
    if (!root || root == p || root == q) return root;
    TreeNode* left = lowestCommonAncestor(root->left, p, q);
    TreeNode* right = lowestCommonAncestor(root->right, p, q);
    if (left && right) return root;
    return left ? left : right;
}`,
    javascript: `function lca(root, p, q) {
    if (!root || root === p || root === q) return root;
    const left = lca(root.left, p, q);
    const right = lca(root.right, p, q);
    if (left && right) return root;
    return left || right;
}`
  },
  bstSearchInsert: {
    java: `public class BSTSearchInsert {
    public static TreeNode search(TreeNode root, int val) {
        while (root != null && root.val != val) {
            root = val < root.val ? root.left : root.right;
        }
        return root;
    }
    public static TreeNode insert(TreeNode root, int val) {
        if (root == null) return new TreeNode(val);
        if (val < root.val) root.left = insert(root.left, val);
        else root.right = insert(root.right, val);
        return root;
    }
}`,
    python: `def search(root, val):
    while root and root.val != val:
        root = root.left if val < root.val else root.right
    return root

def insert(root, val):
    if not root: return TreeNode(val)
    if val < root.val: root.left = insert(root.left, val)
    else: root.right = insert(root.right, val)
    return root`,
    cpp: `TreeNode* search(TreeNode* root, int val) {
    while (root && root->val != val)
        root = val < root->val ? root->left : root->right;
    return root;
}

TreeNode* insert(TreeNode* root, int val) {
    if (!root) return new TreeNode(val);
    if (val < root->val) root->left = insert(root->left, val);
    else root->right = insert(root->right, val);
    return root;
}`,
    javascript: `function search(root, val) {
    while (root && root.val !== val) {
        root = val < root.val ? root.left : root.right;
    }
    return root;
}

function insert(root, val) {
    if (!root) return new TreeNode(val);
    if (val < root.val) root.left = insert(root.left, val);
    else root.right = insert(root.right, val);
    return root;
}`
  },
  bstValidate: {
    java: `public class BSTValidate {
    public static boolean isValidBST(TreeNode root) {
        return validate(root, Long.MIN_VALUE, Long.MAX_VALUE);
    }
    private static boolean validate(TreeNode node, long min, long max) {
        if (node == null) return true;
        if (node.val <= min || node.val >= max) return false;
        return validate(node.left, min, node.val) && validate(node.right, node.val, max);
    }
}`,
    python: `def is_valid_bst(root):
    def validate(node, min_val, max_val):
        if not node: return True
        if node.val <= min_val or node.val >= max_val: return False
        return validate(node.left, min_val, node.val) and validate(node.right, node.val, max_val)
    return validate(root, float('-inf'), float('inf'))`,
    cpp: `bool isValidBST(TreeNode* root) {
    return validate(root, LLONG_MIN, LLONG_MAX);
}

bool validate(TreeNode* node, long long min, long long max) {
    if (!node) return true;
    if (node->val <= min || node->val >= max) return false;
    return validate(node->left, min, node->val) && validate(node->right, node->val, max);
}`,
    javascript: `function isValidBST(root) {
    function validate(node, min, max) {
        if (!node) return true;
        if (node.val <= min || node.val >= max) return false;
        return validate(node.left, min, node.val) && validate(node.right, node.val, max);
    }
    return validate(root, -Infinity, Infinity);
}`
  },
  bstKthSmallest: {
    java: `public class BSTKthSmallest {
    public static int kthSmallest(TreeNode root, int k) {
        Stack<TreeNode> stack = new Stack<>();
        while (true) {
            while (root != null) {
                stack.push(root);
                root = root.left;
            }
            root = stack.pop();
            if (--k == 0) return root.val;
            root = root.right;
        }
    }
}`,
    python: `def kth_smallest(root, k):
    stack = []
    while True:
        while root:
            stack.append(root)
            root = root.left
        root = stack.pop()
        k -= 1
        if k == 0: return root.val
        root = root.right`,
    cpp: `#include <stack>
using namespace std;

int kthSmallest(TreeNode* root, int k) {
    stack<TreeNode*> st;
    while (true) {
        while (root) {
            st.push(root);
            root = root->left;
        }
        root = st.top(); st.pop();
        if (--k == 0) return root->val;
        root = root->right;
    }
}`,
    javascript: `function kthSmallest(root, k) {
    const stack = [];
    while (true) {
        while (root) {
            stack.push(root);
            root = root.left;
        }
        root = stack.pop();
        if (--k === 0) return root.val;
        root = root.right;
    }
}`
  },
  minHeap: {
    java: `import java.util.PriorityQueue;
public class MinHeap {
    public static void main(String[] args) {
        PriorityQueue<Integer> minHeap = new PriorityQueue<>();
        minHeap.offer(5); minHeap.offer(2); minHeap.offer(8);
        System.out.println(minHeap.peek()); // 2
        minHeap.poll();
        System.out.println(minHeap.peek()); // 5
    }
}`,
    python: `import heapq
min_heap = []
heapq.heappush(min_heap, 5)
heapq.heappush(min_heap, 2)
heapq.heappush(min_heap, 8)
print(min_heap[0])  # 2
heapq.heappop(min_heap)
print(min_heap[0])  # 5`,
    cpp: `#include <queue>
#include <iostream>
using namespace std;

int main() {
    priority_queue<int, vector<int>, greater<int>> minHeap;
    minHeap.push(5); minHeap.push(2); minHeap.push(8);
    cout << minHeap.top() << endl; // 2
    minHeap.pop();
    cout << minHeap.top() << endl; // 5
    return 0;
}`,
    javascript: `const minHeap = [];
function push(val) { heap.push(val); heap.sort((a,b)=>a-b); }
function pop() { return heap.shift(); }
function peek() { return heap[0]; }
push(5); push(2); push(8);
console.log(peek()); // 2
pop();
console.log(peek()); // 5`
  },
  maxHeap: {
    java: `import java.util.PriorityQueue;
public class MaxHeap {
    public static void main(String[] args) {
        PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder());
        maxHeap.offer(5); maxHeap.offer(2); maxHeap.offer(8);
        System.out.println(maxHeap.peek()); // 8
        maxHeap.poll();
        System.out.println(maxHeap.peek()); // 5
    }
}`,
    python: `import heapq
max_heap = []
heapq.heappush(max_heap, -5)
heapq.heappush(max_heap, -2)
heapq.heappush(max_heap, -8)
print(-max_heap[0])  # 8
heapq.heappop(max_heap)
print(-max_heap[0])  # 5`,
    cpp: `#include <queue>
#include <iostream>
using namespace std;

int main() {
    priority_queue<int> maxHeap;
    maxHeap.push(5); maxHeap.push(2); maxHeap.push(8);
    cout << maxHeap.top() << endl; // 8
    maxHeap.pop();
    cout << maxHeap.top() << endl; // 5
    return 0;
}`,
    javascript: `const maxHeap = [];
function push(val) { heap.push(-val); heap.sort((a,b)=>a-b); }
function pop() { return -heap.shift(); }
function peek() { return -heap[0]; }
push(5); push(2); push(8);
console.log(peek()); // 8
pop();
console.log(peek()); // 5`
  },
  priorityQueue: {
    java: `import java.util.PriorityQueue;
public class PQDemo {
    public static void main(String[] args) {
        PriorityQueue<Integer> pq = new PriorityQueue<>();
        pq.offer(5); pq.offer(2); pq.offer(8);
        System.out.println(pq.peek()); // 2
        pq.poll();
        System.out.println(pq.peek()); // 5
    }
}`,
    python: `import heapq
pq = []
heapq.heappush(pq, 5)
heapq.heappush(pq, 2)
heapq.heappush(pq, 8)
print(pq[0])  # 2
heapq.heappop(pq)
print(pq[0])  # 5`,
    cpp: `#include <queue>
#include <iostream>
using namespace std;

int main() {
    priority_queue<int, vector<int>, greater<int>> pq;
    pq.push(5); pq.push(2); pq.push(8);
    cout << pq.top() << endl; // 2
    pq.pop();
    cout << pq.top() << endl; // 5
    return 0;
}`,
    javascript: `const pq = [];
function push(val) { heap.push(val); heap.sort((a,b)=>a-b); }
function pop() { return heap.shift(); }
function peek() { return heap[0]; }
push(5); push(2); push(8);
console.log(peek()); // 2
pop();
console.log(peek()); // 5`
  },
  kthLargest: {
    java: `public class KthLargest {
    public static int findKthLargest(int[] nums, int k) {
        PriorityQueue<Integer> minHeap = new PriorityQueue<>();
        for (int num : nums) {
            minHeap.offer(num);
            if (minHeap.size() > k) minHeap.poll();
        }
        return minHeap.peek();
    }
}`,
    python: `import heapq
def find_kth_largest(nums, k):
    min_heap = []
    for num in nums:
        heapq.heappush(min_heap, num)
        if len(min_heap) > k:
            heapq.heappop(min_heap)
    return min_heap[0]`,
    cpp: `#include <queue>
#include <vector>
using namespace std;

int findKthLargest(vector<int>& nums, int k) {
    priority_queue<int, vector<int>, greater<int>> minHeap;
    for (int num : nums) {
        minHeap.push(num);
        if (minHeap.size() > k) minHeap.pop();
    }
    return minHeap.top();
}`,
    javascript: `function findKthLargest(nums, k) {
    const minHeap = [];
    for (const num of nums) {
        minHeap.push(num);
        minHeap.sort((a,b)=>a-b);
        if (minHeap.length > k) minHeap.shift();
    }
    return minHeap[0];
}`
  },
  mergeKSortedLists: {
    java: `import java.util.PriorityQueue;
public class MergeKLists {
    public static ListNode mergeKLists(ListNode[] lists) {
        PriorityQueue<ListNode> pq = new PriorityQueue<>((a,b)->a.val-b.val);
        for (ListNode l : lists) if (l != null) pq.offer(l);
        ListNode dummy = new ListNode(0), tail = dummy;
        while (!pq.isEmpty()) {
            ListNode node = pq.poll();
            tail.next = node;
            tail = tail.next;
            if (node.next != null) pq.offer(node.next);
        }
        return dummy.next;
    }
}`,
    python: `import heapq
def merge_k_lists(lists):
    heap = []
    for i, l in enumerate(lists):
        if l: heapq.heappush(heap, (l.val, i, l))
    dummy = tail = ListNode(0)
    while heap:
        val, i, node = heapq.heappop(heap)
        tail.next = node
        tail = tail.next
        if node.next:
            heapq.heappush(heap, (node.next.val, i, node.next))
    return dummy.next`,
    cpp: `#include <queue>
#include <vector>
using namespace std;

struct Compare {
    bool operator()(ListNode* a, ListNode* b) { return a->val > b->val; }
};

ListNode* mergeKLists(vector<ListNode*>& lists) {
    priority_queue<ListNode*, vector<ListNode*>, Compare> pq;
    for (auto l : lists) if (l) pq.push(l);
    ListNode dummy(0), *tail = &dummy;
    while (!pq.empty()) {
        auto node = pq.top(); pq.pop();
        tail->next = node; tail = tail->next;
        if (node->next) pq.push(node->next);
    }
    return dummy.next;
}`,
    javascript: `function mergeKLists(lists) {
    const heap = [];
    for (let i = 0; i < lists.length; i++) {
        if (lists[i]) heap.push({val: lists[i].val, i, node: lists[i]});
    }
    heap.sort((a,b)=>a.val-b.val);
    const dummy = {val:0, next:null}, tail = dummy;
    while (heap.length) {
        heap.sort((a,b)=>a.val-b.val);
        const {node} = heap.shift();
        tail.next = node; tail = tail.next;
        if (node.next) heap.push({val: node.next.val, i: 0, node: node.next});
    }
    return dummy.next;
}`
  },
  bfs: {
    java: `import java.util.*;
public class BFS {
    public static List<Integer> bfs(Map<Integer, List<Integer>> adj, int start) {
        List<Integer> result = new ArrayList<>();
        Set<Integer> visited = new HashSet<>();
        Queue<Integer> q = new LinkedList<>();
        q.offer(start); visited.add(start);
        while (!q.isEmpty()) {
            int u = q.poll(); result.add(u);
            for (int v : adj.getOrDefault(u, new ArrayList<>())) {
                if (!visited.contains(v)) { visited.add(v); q.offer(v); }
            }
        }
        return result;
    }
}`,
    python: `from collections import deque
def bfs(adj, start):
    visited = set([start])
    q = deque([start])
    result = []
    while q:
        u = q.popleft()
        result.append(u)
        for v in adj.get(u, []):
            if v not in visited:
                visited.add(v)
                q.append(v)
    return result`,
    cpp: `#include <vector>
#include <queue>
#include <unordered_set>
#include <unordered_map>
using namespace std;

vector<int> bfs(unordered_map<int, vector<int>>& adj, int start) {
    vector<int> result;
    unordered_set<int> visited{start};
    queue<int> q; q.push(start);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        result.push_back(u);
        for (int v : adj[u]) if (!visited.count(v)) {
            visited.insert(v); q.push(v);
        }
    }
    return result;
}`,
    javascript: `function bfs(adj, start) {
    const visited = new Set([start]);
    const q = [start];
    const result = [];
    while (q.length) {
        const u = q.shift();
        result.push(u);
        for (const v of adj.get(u) || []) {
            if (!visited.has(v)) { visited.add(v); q.push(v); }
        }
    }
    return result;
}`
  },
  dfs: {
    java: `import java.util.*;
public class DFS {
    public static List<Integer> dfs(Map<Integer, List<Integer>> adj, int start) {
        List<Integer> result = new ArrayList<>();
        Set<Integer> visited = new HashSet<>();
        dfsHelper(adj, start, visited, result);
        return result;
    }
    private static void dfsHelper(Map<Integer, List<Integer>> adj, int u, Set<Integer> visited, List<Integer> result) {
        visited.add(u); result.add(u);
        for (int v : adj.getOrDefault(u, new ArrayList<>())) {
            if (!visited.contains(v)) dfsHelper(adj, v, visited, result);
        }
    }
}`,
    python: `def dfs(adj, start):
    visited = set()
    result = []
    def dfs(u):
        visited.add(u)
        result.append(u)
        for v in adj.get(u, []):
            if v not in visited:
                dfs(v)
    dfs(start)
    return result`,
    cpp: `#include <vector>
#include <unordered_set>
#include <unordered_map>
using namespace std;

void dfsHelper(unordered_map<int, vector<int>>& adj, int u, unordered_set<int>& visited, vector<int>& result) {
    visited.insert(u); result.push_back(u);
    for (int v : adj[u]) if (!visited.count(v)) dfsHelper(adj, v, visited, result);
}

vector<int> dfs(unordered_map<int, vector<int>>& adj, int start) {
    unordered_set<int> visited; vector<int> result;
    dfsHelper(adj, start, visited, result);
    return result;
}`,
    javascript: `function dfs(adj, start) {
    const visited = new Set();
    const result = [];
    function dfs(u) {
        visited.add(u); result.push(u);
        for (const v of adj.get(u) || []) if (!visited.has(v)) dfs(v);
    }
    dfs(start);
    return result;
}`
  },
  connectedComponents: {
    java: `import java.util.*;
public class ConnectedComponents {
    public static List<List<Integer>> components(Map<Integer, List<Integer>> adj) {
        List<List<Integer>> comps = new ArrayList<>();
        Set<Integer> visited = new HashSet<>();
        for (int u : adj.keySet()) {
            if (!visited.contains(u)) {
                List<Integer> comp = new ArrayList<>();
                dfs(adj, u, visited, comp);
                comps.add(comp);
            }
        }
        return comps;
    }
    private static void dfs(Map<Integer, List<Integer>> adj, int u, Set<Integer> visited, List<Integer> comp) {
        visited.add(u); comp.add(u);
        for (int v : adj.getOrDefault(u, new ArrayList<>()))
            if (!visited.contains(v)) dfs(adj, v, visited, comp);
    }
}`,
    python: `def connected_components(adj):
    visited = set()
    comps = []
    def dfs(u, comp):
        visited.add(u); comp.append(u)
        for v in adj.get(u, []):
            if v not in visited: dfs(v, comp)
    for u in adj:
        if u not in visited:
            comp = []
            dfs(u, comp)
            comps.append(comp)
    return comps`,
    cpp: `#include <vector>
#include <unordered_set>
#include <unordered_map>
using namespace std;

void dfs(unordered_map<int, vector<int>>& adj, int u, unordered_set<int>& visited, vector<int>& comp) {
    visited.insert(u); comp.push_back(u);
    for (int v : adj[u]) if (!visited.count(v)) dfs(adj, v, visited, comp);
}

vector<vector<int>> components(unordered_map<int, vector<int>>& adj) {
    vector<vector<int>> comps;
    unordered_set<int> visited;
    for (auto& [u, _] : adj) {
        if (!visited.count(u)) {
            vector<int> comp;
            dfs(adj, u, visited, comp);
            comps.push_back(comp);
        }
    }
    return comps;
}`,
    javascript: `function connectedComponents(adj) {
    const visited = new Set();
    const comps = [];
    function dfs(u, comp) {
        visited.add(u); comp.push(u);
        for (const v of adj.get(u) || []) if (!visited.has(v)) dfs(v, comp);
    }
    for (const u of adj.keys()) {
        if (!visited.has(u)) {
            const comp = [];
            dfs(u, comp);
            comps.push(comp);
        }
    }
    return comps;
}`
  },
  cycleDetectionGraph: {
    java: `import java.util.*;
public class CycleDetection {
    public static boolean hasCycle(Map<Integer, List<Integer>> adj) {
        Map<Integer, Integer> state = new HashMap<>();
        for (int u : adj.keySet())
            if (dfs(adj, u, state)) return true;
        return false;
    }
    private static boolean dfs(Map<Integer, List<Integer>> adj, int u, Map<Integer, Integer> state) {
        state.put(u, 1);
        for (int v : adj.getOrDefault(u, new ArrayList<>())) {
            if (state.getOrDefault(v, 0) == 1) return true;
            if (state.getOrDefault(v, 0) == 0 && dfs(adj, v, state)) return true;
        }
        state.put(u, 2);
        return false;
    }
}`,
    python: `def has_cycle(adj):
    state = {}
    def dfs(u):
        state[u] = 1
        for v in adj.get(u, []):
            if state.get(v) == 1: return True
            if state.get(v) == 0 and dfs(v): return True
        state[u] = 2
        return False
    for u in adj:
        if u not in state and dfs(u): return True
    return False`,
    cpp: `#include <vector>
#include <unordered_map>
#include <unordered_set>
using namespace std;

bool dfs(unordered_map<int, vector<int>>& adj, int u, unordered_map<int, int>& state) {
    state[u] = 1;
    for (int v : adj[u]) {
        if (state[v] == 1) return true;
        if (!state.count(v) && dfs(adj, v, state)) return true;
    }
    state[u] = 2;
    return false;
}

bool hasCycle(unordered_map<int, vector<int>>& adj) {
    unordered_map<int, int> state;
    for (auto& [u, _] : adj)
        if (!state.count(u) && dfs(adj, u, state)) return true;
    return false;
}`,
    javascript: `function hasCycle(adj) {
    const state = new Map(); // 0=unvisited, 1=visiting, 2=visited
    function dfs(u) {
        state.set(u, 1);
        for (const v of adj.get(u) || []) {
            if (state.get(v) === 1) return true;
            if (!state.has(v) && dfs(v)) return true;
        }
        state.set(u, 2);
        return false;
    }
    for (const u of adj.keys()) if (!state.has(u) && dfs(u)) return true;
    return false;
}`
  },
  topologicalSort: {
    java: `import java.util.*;
public class TopologicalSort {
    public static List<Integer> kahn(Map<Integer, List<Integer>> adj) {
        Map<Integer, Integer> indegree = new HashMap<>();
        for (int u : adj.keySet()) indegree.put(u, 0);
        for (int u : adj.keySet())
            for (int v : adj.get(u))
                indegree.put(v, indegree.getOrDefault(v, 0) + 1);
        Queue<Integer> q = new LinkedList<>();
        for (int u : adj.keySet()) if (indegree.get(u) == 0) q.offer(u);
        List<Integer> result = new ArrayList<>();
        while (!q.isEmpty()) {
            int u = q.poll(); result.add(u);
            for (int v : adj.getOrDefault(u, new ArrayList<>())) {
                if (--indegree.get(v) == 0) q.offer(v);
            }
        }
        return result.size() == adj.size() ? result : new ArrayList<>();
    }
}`,
    python: `from collections import deque
def topological_sort(adj):
    indegree = {u: 0 for u in adj}
    for u in adj:
        for v in adj[u]: indegree[v] = indegree.get(v, 0) + 1
    q = deque([u for u in adj if indegree[u] == 0])
    result = []
    while q:
        u = q.popleft(); result.append(u)
        for v in adj.get(u, []):
            indegree[v] -= 1
            if indegree[v] == 0: q.append(v)
    return result if len(result) == len(adj) else []`,
    cpp: `#include <vector>
#include <queue>
#include <unordered_map>
using namespace std;

vector<int> topologicalSort(unordered_map<int, vector<int>>& adj) {
    unordered_map<int, int> indegree;
    for (auto& [u, _] : adj) indegree[u] = 0;
    for (auto& [u, vs] : adj) for (int v : vs) indegree[v]++;
    queue<int> q;
    for (auto& [u, d] : indegree) if (d == 0) q.push(u);
    vector<int> result;
    while (!q.empty()) {
        int u = q.front(); q.pop(); result.push_back(u);
        for (int v : adj[u]) if (--indegree[v] == 0) q.push(v);
    }
    return result.size() == adj.size() ? result : vector<int>{};
}`,
    javascript: `function topologicalSort(adj) {
    const indegree = new Map();
    for (const u of adj.keys()) indegree.set(u, 0);
    for (const [u, vs] of adj) for (const v of vs) indegree.set(v, (indegree.get(v) || 0) + 1);
    const q = [...adj.keys()].filter(u => indegree.get(u) === 0);
    const result = [];
    while (q.length) {
        const u = q.shift(); result.push(u);
        for (const v of adj.get(u) || [])
            if (--indegree.get(v) === 0) q.push(v);
    }
    return result.length === adj.size ? result : [];
}`
  },
  dijkstra: {
    java: `import java.util.*;
public class Dijkstra {
    public static Map<Integer, Long> dijkstra(Map<Integer, List<Pair>> adj, int start) {
        Map<Integer, Long> dist = new HashMap<>();
        for (int u : adj.keySet()) dist.put(u, Long.MAX_VALUE);
        dist.put(start, 0L);
        PriorityQueue<Pair> pq = new PriorityQueue<>(Comparator.comparingLong(p -> p.dist));
        pq.offer(new Pair(start, 0));
        while (!pq.isEmpty()) {
            Pair p = pq.poll();
            if (p.dist > dist.get(p.node)) continue;
            for (Pair e : adj.getOrDefault(p.node, new ArrayList<>())) {
                long alt = p.dist + e.weight;
                if (alt < dist.get(e.node)) {
                    dist.put(e.node, alt);
                    pq.offer(new Pair(e.node, alt));
                }
            }
        }
        return dist;
    }
    static class Pair { int node; long dist; Pair(int n, long d) { node=n; dist=d; } }
}`,
    python: `import heapq
def dijkstra(adj, start):
    dist = {u: float('inf') for u in adj}
    dist[start] = 0
    pq = [(0, start)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]: continue
        for v, w in adj.get(u, []):
            alt = d + w
            if alt < dist[v]:
                dist[v] = alt
                heapq.heappush(pq, (alt, v))
    return dist`,
    cpp: `#include <queue>
#include <vector>
#include <unordered_map>
#include <limits>
using namespace std;

struct Edge { int to; long long w; };
using Graph = unordered_map<int, vector<pair<int, long long>>>;

unordered_map<int, long long> dijkstra(Graph& adj, int start) {
    unordered_map<int, long long> dist;
    for (auto& [u, _] : adj) dist[u] = LLONG_MAX;
    dist[start] = 0;
    using P = pair<long long, int>;
    priority_queue<P, vector<P>, greater<P>> pq;
    pq.emplace(0, start);
    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (d > dist[u]) continue;
        for (auto [v, w] : adj[u]) {
            long long alt = d + w;
            if (alt < dist[v]) { dist[v] = alt; pq.emplace(alt, v); }
        }
    }
    return dist;
}`,
    javascript: `function dijkstra(adj, start) {
    const dist = new Map();
    for (const u of adj.keys()) dist.set(u, Infinity);
    dist.set(start, 0);
    const pq = [{dist: 0, node: start}];
    while (pq.length) {
        pq.sort((a,b)=>a.dist-b.dist);
        const {dist: d, node: u} = pq.shift();
        if (d > dist.get(u)) continue;
        for (const {node: v, weight: w} of adj.get(u) || []) {
            const alt = d + w;
            if (alt < dist.get(v)) {
                dist.set(v, alt);
                pq.push({dist: alt, node: v});
            }
        }
    }
    return dist;
}`
  },
  disjointSets: {
    java: `public class DSU {
    private int[] parent, rank;
    public DSU(int n) { parent = new int[n]; rank = new int[n]; for (int i=0;i<n;i++) parent[i]=i; }
    public int find(int x) { return parent[x]==x ? x : (parent[x]=find(parent[x])); }
    public boolean union(int x, int y) {
        int rx=find(x), ry=find(y);
        if (rx==ry) return false;
        if (rank[rx]<rank[ry]) parent[rx]=ry;
        else if (rank[rx]>rank[ry]) parent[ry]=rx;
        else { parent[ry]=rx; rank[rx]++; }
        return true;
    }
}`,
    python: `class DSU:
    def __init__(self, n): self.parent=list(range(n)); self.rank=[0]*n
    def find(self, x):
        if self.parent[x]!=x: self.parent[x]=self.find(self.parent[x])
        return self.parent[x]
    def union(self, x, y):
        rx, ry = self.find(x), self.find(y)
        if rx==ry: return False
        if self.rank[rx]<self.rank[ry]: self.parent[rx]=ry
        elif self.rank[rx]>self.rank[ry]: self.parent[ry]=rx
        else: self.parent[ry]=rx; self.rank[rx]+=1
        return True`,
    cpp: `struct DSU {
    vector<int> parent, rank;
    DSU(int n): parent(n), rank(n,0) { iota(parent.begin(), parent.end(), 0); }
    int find(int x) { return parent[x]==x ? x : parent[x]=find(parent[x]); }
    bool unite(int x, int y) {
        int rx=find(x), ry=find(y);
        if (rx==ry) return false;
        if (rank[rx]<rank[ry]) parent[rx]=ry;
        else if (rank[rx]>rank[ry]) parent[ry]=rx;
        else { parent[ry]=rx; rank[rx]++; }
        return true;
    }
};`,
    javascript: `class DSU {
    constructor(n) { this.parent=Array.from({length:n},(_,i)=>i); this.rank=new Array(n).fill(0); }
    find(x) { return this.parent[x]===x ? x : this.parent[x]=this.find(this.parent[x]); }
    union(x, y) {
        let rx=this.find(x), ry=this.find(y);
        if (rx===ry) return false;
        if (this.rank[rx]<this.rank[ry]) this.parent[rx]=ry;
        else if (this.rank[rx]>this.rank[ry]) this.parent[ry]=rx;
        else { this.parent[ry]=rx; this.rank[rx]++; }
        return true;
    }
}`
  },
  numberOfIslands: {
    java: `public class NumberOfIslands {
    public static int numIslands(char[][] grid) {
        if (grid.length == 0) return 0;
        int rows = grid.length, cols = grid[0].length, count = 0;
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (grid[r][c] == '1') {
                    count++;
                    dfs(grid, r, c);
                }
            }
        }
        return count;
    }
    private static void dfs(char[][] grid, int r, int c) {
        if (r < 0 || r >= grid.length || c < 0 || c >= grid[0].length || grid[r][c] != '1') return;
        grid[r][c] = '0';
        dfs(grid, r+1, c); dfs(grid, r-1, c); dfs(grid, r, c+1); dfs(grid, r, c-1);
    }
}`,
    python: `def num_islands(grid):
    if not grid: return 0
    rows, cols = len(grid), len(grid[0])
    def dfs(r, c):
        if r<0 or r>=len(grid) or c<0 or c>=len(grid[0]) or grid[r][c]!='1': return
        grid[r][c]='0'
        dfs(r+1,c); dfs(r-1,c); dfs(r,c+1); dfs(r,c-1)
    count=0
    for r in range(len(grid)):
        for c in range(len(grid[0])):
            if grid[r][c]=='1':
                count+=1; dfs(r,c)
    return count`,
    cpp: `int numIslands(vector<vector<char>>& grid) {
    if (grid.empty()) return 0;
    int rows=grid.size(), cols=grid[0].size(), count=0;
    function<void(int,int)> dfs = [&](int r, int c) {
        if (r<0||r>=grid.size()||c<0||c>=grid[0].size()||grid[r][c]!='1') return;
        grid[r][c]='0';
        dfs(r+1,c); dfs(r-1,c); dfs(r,c+1); dfs(r,c-1);
    };
    int count=0;
    for (int r=0;r<rows;r++) for (int c=0;c<cols;c++) if (grid[r][c]=='1') { count++; dfs(r,c); }
    return count;
}`,
    javascript: `function numIslands(grid) {
    if (!grid.length) return 0;
    const rows = grid.length, cols = grid[0].length;
    let count = 0;
    function dfs(r, c) {
        if (r<0||r>=rows||c<0||c>=cols||grid[r][c]!=='1') return;
        grid[r][c]='0';
        dfs(r+1,c); dfs(r-1,c); dfs(r,c+1); dfs(r,c-1);
    }
    let count=0;
    for (let r=0;r<rows;r++) for (let c=0;c<cols;c++) if (grid[r][c]==='1') { count++; dfs(r,c); }
    return count;
}`
  },
  courseSchedule: {
    java: `import java.util.*;
public class CourseSchedule {
    public static boolean canFinish(int numCourses, int[][] prerequisites) {
        List<List<Integer>> adj = new ArrayList<>();
        int[] indegree = new int[numCourses];
        for (int i=0;i<numCourses;i++) adj.add(new ArrayList<>());
        for (int[] p : prerequisites) {
            adj.get(p[1]).add(p[0]);
            indegree[p[0]]++;
        }
        Queue<Integer> q = new LinkedList<>();
        for (int i=0;i<numCourses;i++) if (indegree[i]==0) q.offer(i);
        int count=0;
        while (!q.isEmpty()) {
            int u=q.poll();
            for (int v : adj.get(u)) if (--indegree[v]==0) q.offer(v);
            count++;
        }
        return count==numCourses;
    }
}`,
    python: `from collections import deque
def can_finish(num_courses, prerequisites):
    adj = [[] for _ in range(num_courses)]
    indegree = [0]*num_courses
    for a,b in prerequisites:
        adj[b].append(a); indegree[a]+=1
    q=deque([i for i in range(num_courses) if indegree[i]==0])
    count=0
    while q:
        u=q.popleft()
        for v in adj[u]:
            indegree[v]-=1
            if indegree[v]==0: q.append(v)
    return count==num_courses`,
    cpp: `bool canFinish(int numCourses, vector<vector<int>>& prerequisites) {
    vector<vector<int>> adj(numCourses);
    vector<int> indegree(numCourses,0);
    for (auto& p: prerequisites) { adj[p[1]].push_back(p[0]); indegree[p[0]]++; }
    queue<int> q;
    for (int i=0;i<numCourses;i++) if (indegree[i]==0) q.push(i);
    int count=0;
    while (!q.empty()) {
        int u=q.front(); q.pop();
        for (int v: adj[u]) if (--indegree[v]==0) q.push(v);
    }
    return count==numCourses;
}`,
    javascript: `function canFinish(numCourses, prerequisites) {
    const adj = Array.from({length: numCourses}, () => []);
    const indegree = new Array(numCourses).fill(0);
    for (const [a,b] of prerequisites) { adj[b].push(a); indegree[a]++; }
    const q = [];
    for (let i=0;i<numCourses;i++) if (indegree[i]===0) q.push(i);
    let count=0;
    while (q.length) {
        const u=q.shift();
        for (const v of adj[u]) if (--indegree[v]===0) q.push(v);
        count++;
    }
    return count===numCourses;
}`
  },
  greedyChoice: {
    java: `public class GreedyChoice {
    // Activity Selection: maximum non-overlapping intervals
    public static int maxActivities(int[][] intervals) {
        Arrays.sort(intervals, (a,b)->Integer.compare(a[1],b[1]));
        int count=0, lastEnd=-1;
        for (int[] iv: intervals) {
            if (iv[0]>=lastEnd) { count++; lastEnd=iv[1]; }
        }
        return count;
    }
}`,
    python: `def max_activities(intervals):
    intervals.sort(key=lambda x: x[1])
    count, last_end = 0, -1
    for s, e in intervals:
        if s >= last_end:
            count += 1
            last_end = e
    return count`,
    cpp: `#include <vector>
#include <algorithm>
using namespace std;

int maxActivities(vector<vector<int>>& intervals) {
    sort(intervals.begin(), intervals.end(), [](auto& a, auto& b){ return a[1] < b[1]; });
    int count=0, lastEnd=-1;
    for (auto& iv: intervals) {
        if (iv[0] >= lastEnd) { count++; lastEnd = iv[1]; }
    }
    return count;
}`,
    javascript: `function maxActivities(intervals) {
    intervals.sort((a,b)=>a[1]-b[1]);
    let count=0, lastEnd=-1;
    for (const [s,e] of intervals) {
        if (s>=lastEnd) { count++; lastEnd=e; }
    }
    return count;
}`
  },
  intervalScheduling: {
    java: `public class IntervalScheduling {
    public static List<int[]> merge(int[][] intervals) {
        Arrays.sort(intervals, (a,b)->Integer.compare(a[0],b[0]));
        List<int[]> merged = new ArrayList<>();
        for (int[] iv : intervals) {
            if (merged.isEmpty() || iv[0] > merged.get(merged.size()-1)[1])
                merged.add(iv);
            else merged.get(merged.size()-1)[1] = Math.max(merged.get(merged.size()-1)[1], iv[1]);
        }
        return merged;
    }
}`,
    python: `def merge_intervals(intervals):
    intervals.sort(key=lambda x: x[0])
    merged = []
    for iv in intervals:
        if not merged or iv[0] > merged[-1][1]:
            merged.append(iv)
        else:
            merged[-1][1] = max(merged[-1][1], iv[1])
    return merged`,
    cpp: `#include <vector>
#include <algorithm>
using namespace std;

vector<vector<int>> mergeIntervals(vector<vector<int>>& intervals) {
    sort(intervals.begin(), intervals.end());
    vector<vector<int>> merged;
    for (auto& iv : intervals) {
        if (merged.empty() || iv[0] > merged.back()[1])
            merged.push_back(iv);
        else merged.back()[1] = max(merged.back()[1], iv[1]);
    }
    return merged;
}`,
    javascript: `function mergeIntervals(intervals) {
    intervals.sort((a,b)=>a[0]-b[0]);
    const merged = [];
    for (const iv of intervals) {
        if (!merged.length || iv[0] > merged[merged.length-1][1]) merged.push(iv);
        else merged[merged.length-1][1] = Math.max(merged[merged.length-1][1], iv[1]);
    }
    return merged;
}`
  },
  meetingRooms: {
    java: `import java.util.*;
public class MeetingRooms {
    public static boolean canAttendAll(int[][] intervals) {
        Arrays.sort(intervals, (a,b)->Integer.compare(a[0],b[0]));
        for (int i=1;i<intervals.length;i++)
            if (intervals[i][0] < intervals[i-1][1]) return false;
        return true;
    }
    public static int minMeetingRooms(int[][] intervals) {
        int[] starts = new int[intervals.length];
        int[] ends = new int[intervals.length];
        for (int i=0;i<intervals.length;i++) { starts[i]=intervals[i][0]; ends[i]=intervals[i][1]; }
        Arrays.sort(starts); Arrays.sort(ends);
        int rooms=0, endPtr=0;
        for (int s : starts) {
            if (s < ends[endPtr]) rooms++;
            else endPtr++;
        }
        return rooms;
    }
}`,
    python: `def can_attend_all(intervals):
    intervals.sort(key=lambda x: x[0])
    for i in range(1, len(intervals)):
        if intervals[i][0] < intervals[i-1][1]: return False
    return True

def min_meeting_rooms(intervals):
    starts = sorted(i[0] for i in intervals)
    ends = sorted(i[1] for i in intervals)
    rooms = end_ptr = 0
    for s in starts:
        if s < ends[end_ptr]: rooms += 1
        else: end_ptr += 1
    return rooms`,
    cpp: `bool canAttendAll(vector<vector<int>>& intervals) {
    sort(intervals.begin(), intervals.end());
    for (int i=1;i<intervals.size();i++) if (intervals[i][0] < intervals[i-1][1]) return false;
    return true;
}

int minMeetingRooms(vector<vector<int>>& intervals) {
    vector<int> starts, ends;
    for (auto& iv: intervals) { starts.push_back(iv[0]); ends.push_back(iv[1]); }
    sort(starts.begin(), starts.end()); sort(ends.begin(), ends.end());
    int rooms=0, endPtr=0;
    for (int s: starts) { if (s < ends[endPtr]) rooms++; else endPtr++; }
    return rooms;
}`,
    javascript: `function canAttendAll(intervals) {
    intervals.sort((a,b)=>a[0]-b[0]);
    for (let i=1;i<intervals.length;i++) if (intervals[i][0] < intervals[i-1][1]) return false;
    return true;
}

function minMeetingRooms(intervals) {
    const starts = intervals.map(i=>i[0]).sort((a,b)=>a-b);
    const ends = intervals.map(i=>i[1]).sort((a,b)=>a-b);
    let rooms=0, endPtr=0;
    for (const s of starts) { if (s < ends[endPtr]) rooms++; else endPtr++; }
    return rooms;
}`
  },
  dpBasics: {
    java: `public class DPBasics {
    public static int fib(int n) {
        if (n <= 1) return n;
        int[] dp = new int[n+1];
        dp[0]=0; dp[1]=1;
        for (int i=2;i<=n;i++) dp[i]=dp[i-1]+dp[i-2];
        return dp[n];
    }
}`,
    python: `def fib(n):
    if n <= 1: return n
    dp = [0]*(n+1)
    dp[1]=1
    for i in range(2, n+1): dp[i]=dp[i-1]+dp[i-2]
    return dp[n]`,
    cpp: `int fib(int n) {
    if (n <= 1) return n;
    vector<int> dp(n+1); dp[1]=1;
    for (int i=2;i<=n;i++) dp[i]=dp[i-1]+dp[i-2];
    return dp[n];
}`,
    javascript: `function fib(n) {
    if (n <= 1) return n;
    const dp = [0, 1];
    for (let i = 2; i <= n; i++) dp[i] = dp[i-1] + dp[i-2];
    return dp[n];
}`
  },
  memoization: {
    java: `import java.util.*;
public class Memoization {
    private Map<Integer, Integer> memo = new HashMap<>();
    public int fib(int n) {
        if (n <= 1) return n;
        if (memo.containsKey(n)) return memo.get(n);
        int result = fib(n-1) + fib(n-2);
        memo.put(n, result);
        return result;
    }
}`,
    python: `def fib(n, memo={}):
    if n <= 1: return n
    if n in memo: return memo[n]
    memo[n] = fib(n-1, memo) + fib(n-2, memo)
    return memo[n]`,
    cpp: `#include <unordered_map>
using namespace std;

int fib(int n, unordered_map<int, int>& memo) {
    if (n <= 1) return n;
    if (memo.count(n)) return memo[n];
    return memo[n] = fib(n-1, memo) + fib(n-2, memo);
}`,
    javascript: `function fib(n, memo = {}) {
    if (n <= 1) return n;
    if (n in memo) return memo[n];
    return memo[n] = fib(n-1, memo) + fib(n-2, memo);
}`
  },
  tabulation: {
    java: `public class Tabulation {
    public static int fib(int n) {
        if (n <= 1) return n;
        int[] dp = new int[n+1];
        dp[0]=0; dp[1]=1;
        for (int i=2;i<=n;i++) dp[i]=dp[i-1]+dp[i-2];
        return dp[n];
    }
}`,
    python: `def fib(n):
    if n <= 1: return n
    dp = [0]*(n+1)
    dp[1]=1
    for i in range(2, n+1): dp[i]=dp[i-1]+dp[i-2]
    return dp[n]`,
    cpp: `int fib(int n) {
    if (n <= 1) return n;
    vector<int> dp(n+1); dp[1]=1;
    for (int i=2;i<=n;i++) dp[i]=dp[i-1]+dp[i-2];
    return dp[n];
}`,
    javascript: `function fib(n) {
    if (n <= 1) return n;
    const dp = [0, 1];
    for (let i = 2; i <= n; i++) dp[i] = dp[i-1] + dp[i-2];
    return dp[n];
}`
  },
  spaceOptimization: {
    java: `public class SpaceOptimization {
    public static int fib(int n) {
        if (n <= 1) return n;
        int a=0, b=1;
        for (int i=2;i<=n;i++) { int c=a+b; a=b; b=c; }
        return b;
    }
}`,
    python: `def fib(n):
    a, b = 0, 1
    for _ in range(n): a, b = b, a + b
    return a`,
    cpp: `int fib(int n) { int a=0, b=1; for(int i=2;i<=n;i++){int c=a+b;a=b;b=c;} return b; }`,
    javascript: `function fib(n) { let a=0, b=1; for(let i=2;i<=n;i++){const c=a+b;a=b;b=c;} return b; }`
  },
  climbingStairs: {
    java: `public class ClimbingStairs {
    public static int climbStairs(int n) {
        if (n <= 2) return n;
        int a=1, b=2;
        for (int i=3;i<=n;i++) { int c=a+b; a=b; b=c; }
        return b;
    }
}`,
    python: `def climb_stairs(n):
    if n <= 2: return n
    a, b = 1, 2
    for _ in range(3, n+1): a, b = b, a + b
    return b`,
    cpp: `int climbStairs(int n) { if (n<=2) return n; int a=1,b=2; for(int i=3;i<=n;i++){int c=a+b;a=b;b=c;} return b; }`,
    javascript: `function climbStairs(n) { if (n<=2) return n; let a=1,b=2; for(let i=3;i<=n;i++){const c=a+b;a=b;b=c;} return b; }`
  },
  houseRobber: {
    java: `public class HouseRobber {
    public static int rob(int[] nums) {
        if (nums.length==1) return nums[0];
        int a=nums[0], b=Math.max(nums[0], nums[1]);
        for (int i=2;i<nums.length;i++) {
            int c=Math.max(b, a+nums[i]);
            a=b; b=c;
        }
        return b;
    }
}`,
    python: `def rob(nums):
    if len(nums)==1: return nums[0]
    a, b = nums[0], max(nums[0], nums[1])
    for i in range(2, len(nums)):
        a, b = b, max(b, a + nums[i])
    return b`,
    cpp: `int rob(vector<int>& nums) {
    if (nums.size()==1) return nums[0];
    int a=nums[0], b=max(nums[0], nums[1]);
    for (int i=2;i<nums.size();i++) { int c=max(b, a+nums[i]); a=b; b=c; }
    return b;
}`,
    javascript: `function rob(nums) {
    if (nums.length===1) return nums[0];
    let a=nums[0], b=Math.max(nums[0], nums[1]);
    for (let i=2;i<nums.length;i++) { const c=Math.max(b, a+nums[i]); a=b; b=c; }
    return b;
}`
  },
  coinChange: {
    java: `public class CoinChange {
    public static int coinChange(int[] coins, int amount) {
        int[] dp = new int[amount+1];
        Arrays.fill(dp, amount+1);
        dp[0]=0;
        for (int i=1;i<=amount;i++)
            for (int c : coins) if (c<=i) dp[i]=Math.min(dp[i], dp[i-c]+1);
        return dp[amount] > amount ? -1 : dp[amount];
    }
}`,
    python: `def coin_change(coins, amount):
    dp = [amount+1]*(amount+1)
    dp[0]=0
    for i in range(1, amount+1):
        for c in coins:
            if c<=i: dp[i]=min(dp[i], dp[i-c]+1)
    return dp[amount] if dp[amount]<=amount else -1`,
    cpp: `int coinChange(vector<int>& coins, int amount) {
    vector<int> dp(amount+1, amount+1); dp[0]=0;
    for (int i=1;i<=amount;i++)
        for (int c: coins) if (c<=i) dp[i]=min(dp[i], dp[i-c]+1);
    return dp[amount]>amount ? -1 : dp[amount];
}`,
    javascript: `function coinChange(coins, amount) {
    const dp = new Array(amount+1).fill(amount+1);
    dp[0]=0;
    for (let i=1;i<=amount;i++)
        for (const c of coins) if (c<=i) dp[i]=Math.min(dp[i], dp[i-c]+1);
    return dp[amount] > amount ? -1 : dp[amount];
}`
  },
  lcs: {
    java: `public class LCS {
    public static int lcs(String s1, String s2) {
        int m=s1.length(), n=s2.length();
        int[][] dp = new int[m+1][n+1];
        for (int i=1;i<=m;i++)
            for (int j=1;j<=n;j++)
                if (s1.charAt(i-1)==s2.charAt(j-1)) dp[i][j]=dp[i-1][j-1]+1;
                else dp[i][j]=Math.max(dp[i-1][j], dp[i][j-1]);
        return dp[m][n];
    }
}`,
    python: `def lcs(s1, s2):
    m, n = len(s1), len(s2)
    dp = [[0]*(n+1) for _ in range(m+1)]
    for i in range(1, m+1):
        for j in range(1, n+1):
            if s1[i-1]==s2[j-1]: dp[i][j]=dp[i-1][j-1]+1
            else: dp[i][j]=max(dp[i-1][j], dp[i][j-1])
    return dp[m][n]`,
    cpp: `int lcs(string s1, string s2) {
    int m=s1.size(), n=s2.size();
    vector<vector<int>> dp(m+1, vector<int>(n+1));
    for (int i=1;i<=m;i++) for (int j=1;j<=n;j++)
        if (s1[i-1]==s2[j-1]) dp[i][j]=dp[i-1][j-1]+1;
        else dp[i][j]=max(dp[i-1][j], dp[i][j-1]);
    return dp[m][n];
}`,
    javascript: `function lcs(s1, s2) {
    const m=s1.length, n=s2.length;
    const dp = Array.from({length:m+1},()=>new Array(n+1).fill(0));
    for (let i=1;i<=m;i++) for (let j=1;j<=n;j++)
        if (s1[i-1]===s2[j-1]) dp[i][j]=dp[i-1][j-1]+1;
        else dp[i][j]=Math.max(dp[i-1][j], dp[i][j-1]);
    return dp[m][n];
}`
  },
  lis: {
    java: `public class LIS {
    public static int lengthOfLIS(int[] nums) {
        int[] tails = new int[nums.length];
        int size = 0;
        for (int x : nums) {
            int i = Arrays.binarySearch(tails, 0, size, x);
            if (i < 0) i = -(i + 1);
            tails[i] = x;
            if (i == size) size++;
        }
        return size;
    }
}`,
    python: `def length_of_lis(nums):
    import bisect
    tails = []
    for x in nums:
        i = bisect.bisect_left(tails, x)
        if i == len(tails): tails.append(x)
        else: tails[i] = x
    return len(tails)`,
    cpp: `#include <vector>
#include <algorithm>
using namespace std;

int lengthOfLIS(vector<int>& nums) {
    vector<int> tails;
    for (int x : nums) {
        auto it = lower_bound(tails.begin(), tails.end(), x);
        if (it == tails.end()) tails.push_back(x);
        else *it = x;
    }
    return tails.size();
}`,
    javascript: `function lengthOfLIS(nums) {
    const tails = [];
    for (const x of nums) {
        let l = 0, r = tails.length;
        while (l < r) {
            const m = (l + r) >> 1;
            if (tails[m] < x) l = m + 1;
            else r = m;
        }
        if (l === tails.length) tails.push(x);
        else tails[l] = x;
    }
    return tails.length;
}`
  },
  knapsack: {
    java: `public class Knapsack {
    public static int knapsack(int[] wt, int[] val, int W) {
        int n = wt.length;
        int[] dp = new int[W+1];
        for (int i=0;i<val.length;i++)
            for (int w=W;w>=wt[i];w--)
                dp[w]=Math.max(dp[w], val[i]+dp[w-wt[i]]);
        return dp[W];
    }
}`,
    python: `def knapsack(wt, val, W):
    dp = [0]*(W+1)
    for i in range(len(val)):
        for w in range(W, wt[i]-1, -1):
            dp[w] = max(dp[w], val[i] + dp[w-wt[i]])
    return dp[W]`,
    cpp: `int knapsack(vector<int>& wt, vector<int>& val, int W) {
    vector<int> dp(W+1);
    for (int i=0;i<val.size();i++)
        for (int w=W;w>=wt[i];w--)
            dp[w]=max(dp[w], val[i]+dp[w-wt[i]]);
    return dp[W];
}`,
    javascript: `function knapsack(wt, val, W) {
    const dp = new Array(W+1).fill(0);
    for (let i=0;i<val.length;i++)
        for (let w=W;w>=wt[i];w--)
            dp[w]=Math.max(dp[w], val[i]+dp[w-wt[i]]);
    return dp[W];
}`
  },
  gridDP: {
    java: `public class GridDP {
    public static int minPathSum(int[][] grid) {
        int m=grid.length, n=grid[0].length;
        int[][] dp = new int[m][n];
        dp[0][0]=grid[0][0];
        for (int i=1;i<m;i++) dp[i][0]=dp[i-1][0]+grid[i][0];
        for (int j=1;j<n;j++) dp[0][j]=dp[0][j-1]+grid[0][j];
        for (int i=1;i<m;i++)
            for (int j=1;j<n;j++)
                dp[i][j]=Math.min(dp[i-1][j], dp[i][j-1])+grid[i][j];
        return dp[m-1][n-1];
    }
}`,
    python: `def min_path_sum(grid):
    m, n = len(grid), len(grid[0])
    dp = [[0]*n for _ in range(m)]
    dp[0][0] = grid[0][0]
    for i in range(1, m): dp[i][0] = dp[i-1][0] + grid[i][0]
    for j in range(1, n): dp[0][j] = dp[0][j-1] + grid[0][j]
    for i in range(1, m):
        for j in range(1, n):
            dp[i][j] = min(dp[i-1][j], dp[i][j-1]) + grid[i][j]
    return dp[-1][-1]`,
    cpp: `int minPathSum(vector<vector<int>>& grid) {
    int m=grid.size(), n=grid[0].size();
    vector<vector<int>> dp(m, vector<int>(n));
    dp[0][0]=grid[0][0];
    for (int i=1;i<m;i++) dp[i][0]=dp[i-1][0]+grid[i][0];
    for (int j=1;j<n;j++) dp[0][j]=dp[0][j-1]+grid[0][j];
    for (int i=1;i<m;i++)
        for (int j=1;j<n;j++)
            dp[i][j]=min(dp[i-1][j], dp[i][j-1])+grid[i][j];
    return dp[m-1][n-1];
}`,
    javascript: `function minPathSum(grid) {
    const m=grid.length, n=grid[0].length;
    const dp = Array.from({length:m},()=>new Array(n).fill(0));
    dp[0][0]=grid[0][0];
    for (let i=1;i<m;i++) dp[i][0]=dp[i-1][0]+grid[i][0];
    for (let j=1;j<n;j++) dp[0][j]=dp[0][j-1]+grid[0][j];
    for (let i=1;i<m;i++)
        for (let j=1;j<n;j++)
            dp[i][j]=Math.min(dp[i-1][j], dp[i][j-1])+grid[i][j];
    return dp[m-1][n-1];
}`
  },
  trie: {
    java: `public class Trie {
    static class Node { Node[] children = new Node[26]; boolean isEnd = false; }
    private Node root = new Node();
    public void insert(String word) {
        Node node = root;
        for (char c : word.toCharArray()) {
            int idx = c - 'a';
            if (node.children[idx] == null) node.children[idx] = new Node();
            node = node.children[idx];
        }
        node.isEnd = true;
    }
    public boolean search(String word) {
        Node node = root;
        for (char c : word.toCharArray()) {
            int idx = c - 'a';
            if (node.children[idx] == null) return false;
            node = node.children[idx];
        }
        return node.isEnd;
    }
}`,
    python: `class TrieNode:
    def __init__(self): self.children={}; self.is_end=False

class Trie:
    def __init__(self): self.root=TrieNode()
    def insert(self, word):
        node=self.root
        for c in word:
            if c not in node.children: node.children[c]=TrieNode()
            node=node.children[c]
        node.is_end=True
    def search(self, word):
        node=self.root
        for c in word:
            if c not in node.children: return False
            node=node.children[c]
        return node.is_end`,
    cpp: `struct TrieNode { TrieNode* children[26]={}; bool isEnd=false; };
class Trie {
    TrieNode* root = new TrieNode();
    void insert(string word) {
        TrieNode* node = root;
        for (char c : word) {
            int idx = c-'a';
            if (!node->children[idx]) node->children[idx] = new TrieNode();
            node = node->children[idx];
        }
        node->isEnd = true;
    }
    bool search(string word) {
        TrieNode* node = root;
        for (char c : word) {
            int idx = c-'a';
            if (!node->children[idx]) return false;
            node = node->children[idx];
        }
        return node->isEnd;
    }
};`,
    javascript: `class TrieNode { constructor() { this.children={}; this.isEnd=false; } }
class Trie {
    constructor() { this.root=new TrieNode(); }
    insert(word) { let node=this.root; for(const c of word){ if(!node.children[c]) node.children[c]=new TrieNode(); node=node.children[c]; } node.isEnd=true; }
    search(word) { let node=this.root; for(const c of word){ if(!node.children[c]) return false; node=node.children[c]; } return node.isEnd; }
}`
  },
  mst: {
    java: `import java.util.*;
public class MST {
    public static List<int[]> prim(int n, int[][] edges) {
        List<int[]>[] adj = new ArrayList<>();
        for (int i=0;i<n;i++) adj.add(new ArrayList<>());
        for (int[] e: edges) { adj.get(e[0]).add(new int[]{e[1],e[2]}); adj.get(e[1]).add(new int[]{e[0],e[2]}); }
        PriorityQueue<int[]> pq = new PriorityQueue<>((a,b)->a[1]-b[1]);
        boolean[] visited = new boolean[n];
        pq.offer(new int[]{0,0});
        List<int[]> mst = new ArrayList<>();
        while (!pq.isEmpty() && mst.size() < n-1) {
            int[] cur = pq.poll(); int u=cur[0], w=cur[1];
            if (visited[u]) continue;
            visited[u]=true; if (u!=0) mst.add(new int[]{u,w});
            for (int[] e: adj.get(u)) if (!visited[e[0]]) pq.offer(new int[]{e[0],e[1]});
        }
        return mst;
    }
}`,
    python: `import heapq
def prim(n, edges):
    adj = [[] for _ in range(n)]
    for u,v,w in edges: adj[u].append((v,w)); adj[v].append((u,w))
    visited = [False]*n
    pq = [(0, 0)]
    mst = []
    while pq and len(mst) < n-1:
        w, u = heapq.heappop(pq)
        if visited[u]: continue
        visited[u]=True; mst.append(u)
        for v,w in adj[u]:
            if not visited[v]: heapq.heappush(pq, (w, v))
    return mst`,
    cpp: `#include <vector>
#include <queue>
using namespace std;

vector<int> prim(int n, vector<tuple<int,int,int>>& edges) {
    vector<vector<pair<int,int>>> adj(n);
    for (auto& [u,v,w] : edges) { adj[u].push_back({v,w}); adj[v].push_back({u,w}); }
    vector<bool> visited(n,false);
    priority_queue<pair<int,int>, vector<pair<int,int>>, greater<pair<int,int>>> pq;
    pq.emplace(0,0);
    vector<int> mst;
    while (!pq.empty() && mst.size() < n-1) {
        auto [w,u] = pq.top(); pq.pop();
        if (visited[u]) continue;
        visited[u]=true; mst.push_back(u);
        for (auto [v,w]: adj[u]) if (!visited[v]) pq.emplace(w, v);
    }
    return mst;
}`,
    javascript: `function prim(n, edges) {
    const adj = Array.from({length:n}, () => []);
    for (const [u,v,w] of edges) { adj[u].push([v,w]); adj[v].push([u,w]); }
    const visited = new Array(n).fill(false);
    const pq = [[0, 0]];
    const mst = [];
    while (pq.length && mst.length < n-1) {
        pq.sort((a,b)=>a[0]-b[0]);
        const [w, u] = pq.shift();
        if (visited[u]) continue;
        visited[u]=true; mst.push(u);
        for (const [v,w] of adj[u]) if (!visited[v]) pq.push([w, v]);
    }
    return mst;
}`
  },
  bellmanFord: {
    java: `public class BellmanFord {
    public static long[] bellmanFord(int n, int[][] edges, int src) {
        long[] dist = new long[n];
        Arrays.fill(dist, Long.MAX_VALUE);
        dist[src] = 0;
        for (int i=1;i<n;i++) {
            for (int[] e : edges) {
                if (dist[e[0]] != Long.MAX_VALUE && dist[e[0]] + e[2] < dist[e[1]])
                    dist[e[1]] = dist[e[0]] + e[2];
            }
        }
        return dist;
    }
}`,
    python: `def bellman_ford(n, edges, src):
    dist = [float('inf')]*n
    dist[src] = 0
    for _ in range(n-1):
        for u,v,w in edges:
            if dist[u] != float('inf') and dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
    return dist`,
    cpp: `vector<long long> bellmanFord(int n, vector<tuple<int,int,int>>& edges, int src) {
    vector<long long> dist(n, LLONG_MAX);
    dist[src] = 0;
    for (int i=1;i<n;i++)
        for (auto& [u,v,w] : edges)
            if (dist[u] != LLONG_MAX && dist[u] + w < dist[v])
                dist[v] = dist[u] + w;
    return dist;
}`,
    javascript: `function bellmanFord(n, edges, src) {
    const dist = new Array(n).fill(Infinity);
    dist[src] = 0;
    for (let i=1;i<n;i++)
        for (const [u,v,w] of edges)
            if (dist[u] !== Infinity && dist[u] + w < dist[v])
                dist[v] = dist[u] + w;
    return dist;
}`
  },
  fenwickTree: {
    java: `public class FenwickTree {
    private int[] bit;
    public FenwickTree(int n) { bit = new int[n+1]; }
    public void update(int i, int delta) {
        while (i < bit.length) { bit[i] += delta; i += i & -i; }
    }
    public int query(int i) {
        int sum = 0;
        while (i > 0) { sum += bit[i]; i -= i & -i; }
        return sum;
    }
    public int rangeQuery(int l, int r) { return query(r) - query(l-1); }
}`,
    python: `class FenwickTree:
    def __init__(self, n): self.bit = [0]*(n+1)
    def update(self, i, delta):
        while i < len(self.bit): self.bit[i] += delta; i += i & -i
    def query(self, i):
        s = 0
        while i > 0: s += self.bit[i]; i -= i & -i
        return s
    def range_query(self, l, r): return self.query(r) - self.query(l-1)`,
    cpp: `struct FenwickTree {
    vector<int> bit;
    FenwickTree(int n): bit(n+1) {}
    void update(int i, int delta) { for(;i<bit.size();i+=i&-i) bit[i]+=delta; }
    int query(int i) { int s=0; for(;i>0;i-=i&-i) s+=bit[i]; return s; }
    int rangeQuery(int l, int r) { return query(r) - query(l-1); }
};`,
    javascript: `class FenwickTree {
    constructor(n) { this.bit = new Array(n+1).fill(0); }
    update(i, delta) { for(;i<this.bit.length;i+=i&-i) this.bit[i]+=delta; }
    query(i) { let s=0; for(;i>0;i-=i&-i) s+=this.bit[i]; return s; }
    rangeQuery(l, r) { return this.query(r) - this.query(l-1); }
}`
  },
  segmentTree: {
    java: `public class SegmentTree {
    private int[] tree;
    public SegmentTree(int[] arr) {
        tree = new int[4*arr.length];
        build(1, 0, arr.length-1, arr);
    }
    private void build(int node, int l, int r, int[] arr) {
        if (l==r) { tree[node]=arr[l]; return; }
        int mid=(l+r)/2;
        build(node*2, l, mid, arr);
        build(node*2+1, mid+1, r, arr);
        tree[node]=tree[node*2]+tree[node*2+1];
    }
    public int query(int node, int l, int r, int ql, int qr) {
        if (ql>r || qr<l) return 0;
        if (ql<=l && r<=qr) return tree[node];
        int mid=(l+r)/2;
        return query(node*2, l, mid, ql, qr) + query(node*2+1, mid+1, r, ql, qr);
    }
}`,
    python: `class SegmentTree:
    def __init__(self, arr):
        self.n = len(arr)
        self.tree = [0]*4*self.n
        self.build(1, 0, self.n-1, arr)
    def build(self, node, l, r, arr):
        if l==r: self.tree[node]=arr[l]; return
        mid=(l+r)//2
        self.build(node*2, l, mid, arr)
        self.build(node*2+1, mid+1, r, arr)
        self.tree[node]=self.tree[node*2]+self.tree[node*2+1]
    def query(self, node, l, r, ql, qr):
        if ql>r or qr<l: return 0
        if ql<=l and r<=qr: return self.tree[node]
        mid=(l+r)//2
        return self.query(node*2, l, mid, ql, qr) + self.query(node*2+1, mid+1, r, ql, qr)`,
    cpp: `struct SegmentTree {
    int n; vector<int> tree;
    SegmentTree(const vector<int>& arr) { n=arr.size(); tree.assign(4*n,0); build(1,0,n-1,arr); }
    void build(int node, int l, int r, const vector<int>& arr) {
        if (l==r) { tree[node]=arr[l]; return; }
        int mid=(l+r)/2; build(node*2,l,mid,arr); build(node*2+1,mid+1,r,arr); tree[node]=tree[node*2]+tree[node*2+1];
    }
    int query(int node, int l, int r, int ql, int qr) {
        if (ql>r || qr<l) return 0;
        if (ql<=l && r<=qr) return tree[node];
        int mid=(l+r)/2; return query(node*2,l,mid,ql,qr)+query(node*2+1,mid+1,r,ql,qr);
    }
};`,
    javascript: `class SegmentTree {
    constructor(arr) { this.n=arr.length; this.tree=new Array(4*this.n).fill(0); this.build(1,0,this.n-1,arr); }
    build(node,l,r,arr) { if(l===r){this.tree[node]=arr[l];return} const mid=(l+r)>>1; this.build(node*2,l,mid,arr); this.build(node*2+1,mid+1,r,arr); this.tree[node]=this.tree[node*2]+this.tree[node*2+1]; }
    query(node,l,r,ql,qr) { if(ql>r||qr<l) return 0; if(ql<=l&&r<=qr) return this.tree[node]; const mid=(l+r)>>1; return this.query(node*2,l,mid,ql,qr)+this.query(node*2+1,mid+1,r,ql,qr); }
}`
  },
  rotatedArraySearch: {
    java: `int search(int[] a, int t) {
    int lo = 0, hi = a.length - 1;
    while (lo <= hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] == t) return mid;
        if (a[mid] >= a[lo]) {               // left half is sorted
            if (a[lo] <= t && t < a[mid]) hi = mid - 1;
            else lo = mid + 1;
        } else {                             // right half is sorted
            if (a[mid] < t && t <= a[hi]) lo = mid + 1;
            else hi = mid - 1;
        }
    }
    return -1;
}`,
    python: `def search(a, t):
    lo, hi = 0, len(a) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if a[mid] == t: return mid
        if a[mid] >= a[lo]:                  # left half sorted
            if a[lo] <= t < a[mid]: hi = mid - 1
            else: lo = mid + 1
        else:                                # right half sorted
            if a[mid] < t <= a[hi]: lo = mid + 1
            else: hi = mid - 1
    return -1`,
    cpp: `int search(vector<int>& a, int t) {
    int lo = 0, hi = (int)a.size() - 1;
    while (lo <= hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] == t) return mid;
        if (a[mid] >= a[lo]) {               // left half sorted
            if (a[lo] <= t && t < a[mid]) hi = mid - 1;
            else lo = mid + 1;
        } else {                             // right half sorted
            if (a[mid] < t && t <= a[hi]) lo = mid + 1;
            else hi = mid - 1;
        }
    }
    return -1;
}`,
    javascript: `function search(a, t) {
    let lo = 0, hi = a.length - 1;
    while (lo <= hi) {
        const mid = Math.floor((lo + hi) / 2);
        if (a[mid] === t) return mid;
        if (a[mid] >= a[lo]) {               // left half sorted
            if (a[lo] <= t && t < a[mid]) hi = mid - 1;
            else lo = mid + 1;
        } else {                             // right half sorted
            if (a[mid] < t && t <= a[hi]) lo = mid + 1;
            else hi = mid - 1;
        }
    }
    return -1;
}`
  },
  binarySearchAnswer: {
    java: `boolean feasible(int x) {
    // can x work? e.g. "can we finish within x days?"
    return true;
}
// smallest x in [lo, hi] with feasible(x) == true
int searchOnAnswer(int lo, int hi) {
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (feasible(mid)) hi = mid;     // try to go smaller
        else lo = mid + 1;               // x is too small
    }
    return lo;
}`,
    python: `def feasible(x):
    # can x work? e.g. "can we finish within x days?"
    return True

# smallest x in [lo, hi] with feasible(x) == True
def search_on_answer(lo, hi):
    while lo < hi:
        mid = lo + (hi - lo) // 2
        if feasible(mid):
            hi = mid        # try to go smaller
        else:
            lo = mid + 1    # x is too small
    return lo`,
    cpp: `bool feasible(int x) {
    // can x work? e.g. "can we finish within x days?"
    return true;
}
// smallest x in [lo, hi] with feasible(x) == true
int searchOnAnswer(int lo, int hi) {
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (feasible(mid)) hi = mid;     // try to go smaller
        else lo = mid + 1;               // x is too small
    }
    return lo;
}`,
    javascript: `function feasible(x) {
    // can x work? e.g. "can we finish within x days?"
    return true;
}
// smallest x in [lo, hi] with feasible(x) == true
function searchOnAnswer(lo, hi) {
    while (lo < hi) {
        const mid = lo + Math.floor((hi - lo) / 2);
        if (feasible(mid)) hi = mid;     // try to go smaller
        else lo = mid + 1;               // x is too small
    }
    return lo;
}`
  },
  bigOBasics: {
    java: `public class BigO {
    // O(1): same work for any n
    static int first(int[] a) { return a[0]; }
    // O(log n): search space halves each step
    static int search(int[] a, int t) {
        int lo = 0, hi = a.length - 1;
        while (lo <= hi) {
            int mid = (lo + hi) / 2;
            if (a[mid] == t) return mid;
            if (a[mid] < t) lo = mid + 1; else hi = mid - 1;
        }
        return -1;
    }
    // O(n): one pass over the input
    static int sum(int[] a) {
        int s = 0;
        for (int x : a) s += x;
        return s;
    }
    // O(n^2): nested loops - work grows much faster
    static int pairs(int[] a) {
        int c = 0;
        for (int i = 0; i < a.length; i++)
            for (int j = 0; j < a.length; j++) c++;
        return c;
    }
}`,
    python: `def first(a):
    return a[0]                      # O(1)

def search(a, t):                    # O(log n): halves each step
    lo, hi = 0, len(a) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if a[mid] == t: return mid
        if a[mid] < t: lo = mid + 1
        else: hi = mid - 1
    return -1

def total(a):                        # O(n): one pass
    s = 0
    for x in a: s += x
    return s

def pairs(a):                        # O(n^2): nested loops
    c = 0
    for i in range(len(a)):
        for j in range(len(a)): c += 1
    return c`,
    cpp: `int first(vector<int>& a) { return a[0]; }   // O(1)

// O(log n): halves each step
int search(vector<int>& a, int t) {
    int lo = 0, hi = (int)a.size() - 1;
    while (lo <= hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] == t) return mid;
        if (a[mid] < t) lo = mid + 1; else hi = mid - 1;
    }
    return -1;
}
int sum(vector<int>& a) {            // O(n): one pass
    int s = 0;
    for (int x : a) s += x;
    return s;
}
int pairs(vector<int>& a) {          // O(n^2): nested loops
    int c = 0;
    for (int i = 0; i < (int)a.size(); i++)
        for (int j = 0; j < (int)a.size(); j++) c++;
    return c;
}`,
    javascript: `const first = a => a[0];              // O(1)

function search(a, t) {                 // O(log n): halves each step
    let lo = 0, hi = a.length - 1;
    while (lo <= hi) {
        const mid = Math.floor((lo + hi) / 2);
        if (a[mid] === t) return mid;
        if (a[mid] < t) lo = mid + 1; else hi = mid - 1;
    }
    return -1;
}
function total(a) {                     // O(n): one pass
    let s = 0;
    for (const x of a) s += x;
    return s;
}
function pairs(a) {                     // O(n^2): nested loops
    let c = 0;
    for (let i = 0; i < a.length; i++)
        for (let j = 0; j < a.length; j++) c++;
    return c;
}`
  },
  amortizedAnalysis: {
    java: `public class DynArray {
    int[] a = new int[1];
    int size = 0;
    void add(int x) {
        if (size == a.length) {            // full: grow to double size
            int[] b = new int[a.length * 2];
            for (int i = 0; i < size; i++) b[i] = a[i];  // copy all (rare, costly)
            a = b;
        }
        a[size++] = x;                     // usually O(1)
    }
    // Total copies for n adds is under 2n,
    // so the average (amortized) cost per add is O(1).
}`,
    python: `class DynArray:
    def __init__(self):
        self.a = [0]
        self.size = 0
    def add(self, x):
        if self.size == len(self.a):        # grow to double size
            b = [0] * (len(self.a) * 2)
            for i in range(self.size):
                b[i] = self.a[i]            # copy all (rare, costly)
            self.a = b
        self.a[self.size] = x               # usually O(1)
        self.size += 1
# Total copies under 2n -> amortized O(1) per add`,
    cpp: `struct DynArray {
    vector<int> a{0};
    int sz = 0;
    void add(int x) {
        if (sz == (int)a.size()) {          // grow to double size
            vector<int> b(a.size() * 2);
            for (int i = 0; i < sz; i++) b[i] = a[i];  // copy all (rare)
            a = b;
        }
        a[sz++] = x;                        // usually O(1)
    }
};`,
    javascript: `class DynArray {
    constructor() { this.a = [0]; this.size = 0; }
    add(x) {
        if (this.size === this.a.length) {  // grow to double size
            const b = new Array(this.a.length * 2);
            for (let i = 0; i < this.size; i++) b[i] = this.a[i]; // copy all (rare)
            this.a = b;
        }
        this.a[this.size++] = x;            // usually O(1)
    }
}`
  },
  arrayTraversal: {
    java: `void traverse(int[] arr) {
    int sum = 0;
    int max = arr[0];
    for (int i = 0; i < arr.length; i++) {
        int x = arr[i];
        System.out.println(i + ": " + x);
        sum += x;
        if (x > max) max = x;
    }
    System.out.println("sum=" + sum + ", max=" + max);
}`,
    python: `def traverse(arr):
    total = 0
    mx = arr[0]
    for i in range(len(arr)):
        x = arr[i]
        print(str(i) + ": " + str(x))
        total += x
        if x > mx: mx = x
    print("sum=" + str(total) + ", max=" + str(mx))`,
    cpp: `void traverse(vector<int>& arr) {
    int sum = 0, mx = arr[0];
    for (int i = 0; i < (int)arr.size(); i++) {
        int x = arr[i];
        cout << i << ": " << x << endl;
        sum += x;
        if (x > mx) mx = x;
    }
    cout << "sum=" << sum << ", max=" << mx;
}`,
    javascript: `function traverse(arr) {
    let sum = 0;
    let max = arr[0];
    for (let i = 0; i < arr.length; i++) {
        const x = arr[i];
        console.log(i + ": " + x);
        sum += x;
        if (x > max) max = x;
    }
    console.log("sum=" + sum + ", max=" + max);
}`
  },
  matrixTraversal: {
    java: `void traverse(int[][] m) {
    int sum = 0;
    for (int r = 0; r < m.length; r++) {          // rows
        for (int c = 0; c < m[0].length; c++) {   // columns
            sum += m[r][c];
            System.out.println(m[r][c]);
        }
    }
    // Row-major order. Diagonal cells are where r == c.
}`,
    python: `def traverse(m):
    total = 0
    for r in range(len(m)):
        for c in range(len(m[0])):
            total += m[r][c]
            print(m[r][c])
    # Row-major order. Diagonal cells are where r == c.`,
    cpp: `void traverse(vector<vector<int>>& m) {
    int sum = 0;
    for (int r = 0; r < (int)m.size(); r++)
        for (int c = 0; c < (int)m[0].size(); c++) {
            sum += m[r][c];
            cout << m[r][c] << " ";
        }
    // Row-major order. Diagonal cells are where r == c.
}`,
    javascript: `function traverse(m) {
    let sum = 0;
    for (let r = 0; r < m.length; r++) {
        for (let c = 0; c < m[0].length; c++) {
            sum += m[r][c];
            console.log(m[r][c]);
        }
    }
    // Row-major order. Diagonal cells are where r == c.
}`
  },
  firstLastOccurrence: {
    java: `int first(int[] a, int t) {          // lower bound
    int lo = 0, hi = a.length - 1, ans = -1;
    while (lo <= hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] >= t) {
            if (a[mid] == t) ans = mid;
            hi = mid - 1;                    // keep searching left
        } else lo = mid + 1;
    }
    return ans;
}
int last(int[] a, int t) {           // upper bound - 1
    int lo = 0, hi = a.length - 1, ans = -1;
    while (lo <= hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] <= t) {
            if (a[mid] == t) ans = mid;
            lo = mid + 1;                    // keep searching right
        } else hi = mid - 1;
    }
    return ans;
}`,
    python: `def first(a, t):
    lo, hi, ans = 0, len(a) - 1, -1
    while lo <= hi:
        mid = (lo + hi) // 2
        if a[mid] >= t:
            if a[mid] == t: ans = mid
            hi = mid - 1
        else:
            lo = mid + 1
    return ans

def last(a, t):
    lo, hi, ans = 0, len(a) - 1, -1
    while lo <= hi:
        mid = (lo + hi) // 2
        if a[mid] <= t:
            if a[mid] == t: ans = mid
            lo = mid + 1
        else:
            hi = mid - 1
    return ans`,
    cpp: `int first(vector<int>& a, int t) {
    int lo = 0, hi = (int)a.size() - 1, ans = -1;
    while (lo <= hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] >= t) {
            if (a[mid] == t) ans = mid;
            hi = mid - 1;
        } else lo = mid + 1;
    }
    return ans;
}
int last(vector<int>& a, int t) {
    int lo = 0, hi = (int)a.size() - 1, ans = -1;
    while (lo <= hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] <= t) {
            if (a[mid] == t) ans = mid;
            lo = mid + 1;
        } else hi = mid - 1;
    }
    return ans;
}`,
    javascript: `function first(a, t) {
    let lo = 0, hi = a.length - 1, ans = -1;
    while (lo <= hi) {
        const mid = Math.floor((lo + hi) / 2);
        if (a[mid] >= t) {
            if (a[mid] === t) ans = mid;
            hi = mid - 1;
        } else lo = mid + 1;
    }
    return ans;
}
function last(a, t) {
    let lo = 0, hi = a.length - 1, ans = -1;
    while (lo <= hi) {
        const mid = Math.floor((lo + hi) / 2);
        if (a[mid] <= t) {
            if (a[mid] === t) ans = mid;
            lo = mid + 1;
        } else hi = mid - 1;
    }
    return ans;
}`
  },
  graphRepresentation: {
    java: `Map<String, List<String>> adj = new HashMap<>();
void addEdge(String u, String v) {
    adj.computeIfAbsent(u, k -> new ArrayList<>()).add(v);
    adj.computeIfAbsent(v, k -> new ArrayList<>()).add(u); // undirected
}
// Adjacency list: memory O(V + E), neighbors are quick to visit.
// Adjacency matrix: memory O(V^2), every pair checked in O(1).`,
    python: `from collections import defaultdict
adj = defaultdict(list)
def add_edge(u, v):
    adj[u].append(v)
    adj[v].append(u)   # undirected
# Adjacency list: memory O(V + E), neighbors quick to visit.
# Adjacency matrix: memory O(V^2), every pair checked in O(1).`,
    cpp: `unordered_map<string, vector<string>> adj;
void addEdge(string u, string v) {
    adj[u].push_back(v);
    adj[v].push_back(u); // undirected
}
// Adjacency list: memory O(V + E), neighbors quick to visit.
// Adjacency matrix: memory O(V^2), every pair checked in O(1).`,
    javascript: `const adj = new Map();
function addEdge(u, v) {
    if (!adj.has(u)) adj.set(u, []);
    if (!adj.has(v)) adj.set(v, []);
    adj.get(u).push(v);
    adj.get(v).push(u); // undirected
}
// Adjacency list: memory O(V + E), neighbors quick to visit.
// Adjacency matrix: memory O(V^2), every pair checked in O(1).`
  }
};

// ========================================
// GeeksforGeeks reference article per topic
// (order/source: GFG DSA Tutorial page; content rewritten in own short words)
// ========================================

const GFG_SOURCE = {
  'big-o-basics': 'https://www.geeksforgeeks.org/dsa/asymptotic-notation-and-analysis-based-on-input-size-of-algorithms/',
  'amortized-analysis': 'https://www.geeksforgeeks.org/dsa/analysis-of-algorithms/',
  'recursion-basics': 'https://www.geeksforgeeks.org/dsa/introduction-to-recursion-2/',
  'gcd-euclid': 'https://www.geeksforgeeks.org/dsa/program-to-find-gcd-or-hcf-of-two-numbers/',
  'array-traversal': 'https://www.geeksforgeeks.org/dsa/introduction-to-arrays-data-structure-and-algorithm-tutorials/',
  'kadane': 'https://www.geeksforgeeks.org/dsa/largest-sum-contiguous-subarray/',
  'matrix-traversal': 'https://www.geeksforgeeks.org/dsa/introduction-to-matrix-or-grid-data-structure-and-algorithms-tutorial/',
  'linear-search': 'https://www.geeksforgeeks.org/dsa/linear-search/',
  'binary-search': 'https://www.geeksforgeeks.org/dsa/binary-search/',
  'lower-upper-bounds': 'https://www.geeksforgeeks.org/dsa/implement-lower-bound/',
  'first-last-occurrence': 'https://www.geeksforgeeks.org/dsa/count-number-of-occurrences-or-frequency-in-a-sorted-array/',
  'rotated-array-search': 'https://www.geeksforgeeks.org/dsa/search-an-element-in-a-sorted-and-pivoted-array/',
  'binary-search-answer': 'https://www.geeksforgeeks.org/dsa/searching-algorithms/',
  'bubble-sort': 'https://www.geeksforgeeks.org/dsa/bubble-sort/',
  'insertion-sort': 'https://www.geeksforgeeks.org/dsa/insertion-sort/',
  'merge-intervals': 'https://www.geeksforgeeks.org/dsa/merging-intervals/',
  'meeting-rooms': 'https://www.geeksforgeeks.org/dsa/meeting-rooms-check-if-a-person-can-attend-all-meetings/',
  'move-zeroes': 'https://www.geeksforgeeks.org/dsa/move-zeroes-end-array/',
  'quick-sort': 'https://www.geeksforgeeks.org/dsa/quick-sort-algorithm/',
  'merge-sort': 'https://www.geeksforgeeks.org/dsa/merge-sort/',
  'bit-operations': 'https://www.geeksforgeeks.org/dsa/introduction-to-bitwise-algorithms-data-structures-and-algorithms-tutorial/',
  'hash-map-basics': 'https://www.geeksforgeeks.org/dsa/introduction-to-hashing-2/',
  'frequency-count': 'https://www.geeksforgeeks.org/dsa/counting-frequencies-of-array-elements/',
  'frequency-table': 'https://www.geeksforgeeks.org/dsa/counting-frequencies-of-array-elements/',
  'two-sum': 'https://www.geeksforgeeks.org/dsa/check-if-pair-with-given-sum-exists-in-array/',
  'group-anagrams': 'https://www.geeksforgeeks.org/dsa/group-anagrams/',
  'longest-consecutive': 'https://www.geeksforgeeks.org/dsa/longest-consecutive-subsequence/',
  'two-pointers': 'https://www.geeksforgeeks.org/dsa/two-pointers-technique/',
  'sliding-window': 'https://www.geeksforgeeks.org/dsa/window-sliding-technique/',
  'longest-substring': 'https://www.geeksforgeeks.org/dsa/length-of-the-longest-substring-without-repeating-characters/',
  'prefix-sums': 'https://www.geeksforgeeks.org/dsa/prefix-sum-array-implementation-applications-competitive-programming/',
  'subarray-sum-k': 'https://www.geeksforgeeks.org/dsa/number-subarrays-sum-exactly-equal-k/',
  'prefix-sum-map': 'https://www.geeksforgeeks.org/dsa/understanding-prefix-sums/',
  'subsets': 'https://www.geeksforgeeks.org/dsa/backtracking-to-find-all-subsets/',
  'permutations': 'https://www.geeksforgeeks.org/dsa/write-a-c-program-to-print-all-permutations-of-a-given-string/',
  'combinations': 'https://www.geeksforgeeks.org/dsa/introduction-to-backtracking-2/',
  'backtracking-basics': 'https://www.geeksforgeeks.org/dsa/introduction-to-backtracking-2/',
  'combination-sum': 'https://www.geeksforgeeks.org/dsa/combination-sum/',
  'word-search': 'https://www.geeksforgeeks.org/dsa/check-if-a-word-exists-in-a-grid-or-not/',
  'singly-linked-list': 'https://www.geeksforgeeks.org/dsa/singly-linked-list-tutorial/',
  'doubly-linked-list': 'https://www.geeksforgeeks.org/dsa/doubly-linked-list/',
  'list-reverse': 'https://www.geeksforgeeks.org/dsa/reverse-a-linked-list/',
  'list-middle': 'https://www.geeksforgeeks.org/dsa/write-a-c-function-to-print-the-middle-of-the-linked-list/',
  'cycle-detection': 'https://www.geeksforgeeks.org/dsa/detect-loop-in-a-linked-list/',
  'merge-sorted-lists': 'https://www.geeksforgeeks.org/dsa/introduction-to-linked-list-data-structure/',
  'stack-operations': 'https://www.geeksforgeeks.org/dsa/introduction-to-stack-data-structure-and-algorithm-tutorials/',
  'balanced-parentheses': 'https://www.geeksforgeeks.org/dsa/check-for-balanced-parentheses-in-an-expression/',
  'monotonic-stack': 'https://www.geeksforgeeks.org/dsa/next-greater-element/',
  'next-greater-element': 'https://www.geeksforgeeks.org/dsa/next-greater-element/',
  'queue-operations': 'https://www.geeksforgeeks.org/dsa/introduction-to-queue-data-structure-and-algorithm-tutorials/',
  'deque-operations': 'https://www.geeksforgeeks.org/dsa/deque-data-structure/',
  'sliding-window-max': 'https://www.geeksforgeeks.org/dsa/sliding-window-maximum-maximum-of-all-subarrays-of-size-k/',
  'binary-tree-traversals': 'https://www.geeksforgeeks.org/dsa/inorder-traversal-of-binary-tree/',
  'level-order': 'https://www.geeksforgeeks.org/dsa/level-order-tree-traversal/',
  'tree-height-diameter': 'https://www.geeksforgeeks.org/dsa/diameter-of-a-binary-tree/',
  'tree-balance': 'https://www.geeksforgeeks.org/dsa/how-to-determine-if-a-binary-tree-is-balanced/',
  'lca': 'https://www.geeksforgeeks.org/dsa/lowest-common-ancestor-binary-tree-set-1/',
  'bst-search-insert': 'https://www.geeksforgeeks.org/dsa/binary-search-tree-set-1-search-and-insertion/',
  'bst-validate': 'https://www.geeksforgeeks.org/dsa/a-program-to-check-if-a-binary-tree-is-bst-or-not/',
  'bst-kth-smallest': 'https://www.geeksforgeeks.org/dsa/find-k-th-smallest-element-in-bst-order-statistics-in-bst/',
  'min-heap': 'https://www.geeksforgeeks.org/dsa/binary-heap/',
  'max-heap': 'https://www.geeksforgeeks.org/dsa/binary-heap/',
  'heap-operations': 'https://www.geeksforgeeks.org/dsa/binary-heap/',
  'priority-queue': 'https://www.geeksforgeeks.org/dsa/priority-queue-set-1-introduction/',
  'kth-largest': 'https://www.geeksforgeeks.org/dsa/kth-largest-element-in-an-array/',
  'merge-sorted-lists-heap': 'https://www.geeksforgeeks.org/dsa/merge-k-sorted-arrays/',
  'graph-representation': 'https://www.geeksforgeeks.org/dsa/graph-and-its-representations/',
  'bfs': 'https://www.geeksforgeeks.org/dsa/breadth-first-search-or-bfs-for-a-graph/',
  'dfs': 'https://www.geeksforgeeks.org/dsa/depth-first-search-or-dfs-for-a-graph/',
  'number-of-islands': 'https://www.geeksforgeeks.org/dsa/find-the-number-of-islands-using-dfs/',
  'connected-components': 'https://www.geeksforgeeks.org/dsa/connected-components-in-an-undirected-graph/',
  'cycle-detection-graph': 'https://www.geeksforgeeks.org/dsa/detect-cycle-undirected-graph/',
  'topological-sort': 'https://www.geeksforgeeks.org/dsa/topological-sorting/',
  'course-schedule': 'https://www.geeksforgeeks.org/dsa/find-whether-it-is-possible-to-finish-all-tasks-or-not-from-given-dependencies/',
  'dijkstra': 'https://www.geeksforgeeks.org/dsa/dijkstras-shortest-path-algorithm-greedy-algo-7/',
  'bellman-ford': 'https://www.geeksforgeeks.org/dsa/bellman-ford-algorithm-dp-23/',
  'disjoint-sets': 'https://www.geeksforgeeks.org/dsa/introduction-to-disjoint-set-data-structure-or-union-find-algorithm/',
  'mst': 'https://www.geeksforgeeks.org/dsa/kruskals-minimum-spanning-tree-algorithm-greedy-algo-2/',
  'greedy-choice': 'https://www.geeksforgeeks.org/dsa/introduction-to-greedy-algorithm-data-structures-and-algorithm-tutorials/',
  'interval-scheduling': 'https://www.geeksforgeeks.org/dsa/activity-selection-problem-greedy-algo-1/',
  'dp-basics': 'https://www.geeksforgeeks.org/dsa/introduction-to-dynamic-programming-data-structures-and-algorithm-tutorials/',
  'memoization': 'https://www.geeksforgeeks.org/dsa/introduction-to-dynamic-programming-data-structures-and-algorithm-tutorials/',
  'tabulation': 'https://www.geeksforgeeks.org/dsa/introduction-to-dynamic-programming-data-structures-and-algorithm-tutorials/',
  'space-optimization': 'https://www.geeksforgeeks.org/dsa/introduction-to-dynamic-programming-data-structures-and-algorithm-tutorials/',
  'climbing-stairs': 'https://www.geeksforgeeks.org/dsa/count-ways-reach-nth-stair/',
  'house-robber': 'https://www.geeksforgeeks.org/dsa/find-maximum-possible-stolen-value-houses/',
  'coin-change': 'https://www.geeksforgeeks.org/dsa/coin-change-dp-7/',
  'lcs': 'https://www.geeksforgeeks.org/dsa/longest-common-subsequence-dp-4/',
  'grid-dp': 'https://www.geeksforgeeks.org/dsa/count-possible-paths-top-left-bottom-right-nxm-matrix/',
  'knapsack': 'https://www.geeksforgeeks.org/dsa/0-1-knapsack-problem-dp-10/',
  'lis': 'https://www.geeksforgeeks.org/dsa/longest-increasing-subsequence-dp-3/',
  'sieve-eratosthenes': 'https://www.geeksforgeeks.org/dsa/sieve-of-eratosthenes/',
  'modular-arithmetic': 'https://www.geeksforgeeks.org/dsa/modular-exponentiation-power-in-modular-arithmetic/',
  'trie': 'https://www.geeksforgeeks.org/dsa/trie-insert-and-search/',
  'segment-tree': 'https://www.geeksforgeeks.org/dsa/introduction-to-segment-trees-2/',
  'fenwick-tree': 'https://www.geeksforgeeks.org/dsa/binary-indexed-tree-or-fenwick-tree-2/'
};

// ========================================
// Complete Problem Definitions for All Topics
// ========================================

const DEFAULT_PROBLEMS = {
  // Unit 01: Complexity and Mathematics
  'big-o-basics': {
    statement: `Big O notation describes the upper bound of an algorithm's time or space complexity as the input size grows. It helps us understand how an algorithm scales.

**Key Concepts:**
- O(1): Constant time - array access, hash map lookup
- O(log n): Logarithmic - binary search
- O(n): Linear - single loop over n elements
- O(n log n): Linearithmic - merge sort, heap operations
- O(n²): Quadratic - nested loops
- O(2ⁿ): Exponential - subsets generation

**Rules:**
1. Drop constants: 3n + 5 → O(n)
2. Keep dominant term: n² + n + 100 → O(n²)
3. Add sequential loops: O(n) + O(n) = O(n)
4. Multiply nested loops: O(n) × O(n) = O(n²)`,
    examples: [
      { input: 'for(i=0;i<n;i++) sum+=a[i];', output: 'O(n) - single loop' },
      { input: 'for(i=0;i<n;i++) for(j=0;j<n;j++) work();', output: 'O(n²) - nested loops' },
      { input: 'while(n>0){ n/=2; }', output: 'O(log n) - halves each iteration' }
    ],
    defaultInput: ''
  },
  'amortized-analysis': {
    statement: `Amortized analysis gives the average cost per operation over a sequence of operations, even if some individual operations are expensive.

**Key Example: Dynamic Array (ArrayList)**
- Adding at end: usually O(1)
- When full: resize (allocate 2× capacity, copy all elements) → O(n)
- But resizing happens at sizes 1, 2, 4, 8... total copies < 2n over n insertions
- Amortized cost = O(1) per insertion

**Methods:**
1. Aggregate method: total cost / number of operations
2. Accounting method: assign "credits" to cheap operations to pay for expensive ones
3. Potential method: define potential function Φ(state)`,
    examples: [
      { input: 'ArrayList.add() at end (n insertions)', output: 'Total copies = 1+2+4+...+n < 2n, so amortized O(1)' },
      { input: 'Stack with multipop(k): pop min(k, size) elements', output: 'Each element pushed once, popped at most once → amortized O(1)' }
    ],
    defaultInput: ''
  },
  'gcd-euclid': {
    statement: `The Greatest Common Divisor (GCD) of two integers a and b is the largest integer that divides both without remainder.

**Euclid's Algorithm:**
gcd(a, b) = gcd(b, a mod b)

**Why it works:** Any number dividing both a and b also divides a - b, so it divides the remainder a mod b. The set of common divisors is unchanged.

**Steps:** Replace (a, b) with (b, a mod b) until b = 0. The answer is a.

**Time Complexity:** O(log min(a, b)) - numbers shrink exponentially`,
    examples: [
      { input: 'gcd(48, 18)', output: '48%18=12, 18%12=6, 12%6=0 → GCD = 6' },
      { input: 'gcd(17, 5)', output: '17%5=2, 5%2=1, 2%1=0 → GCD = 1' },
      { input: 'gcd(0, 9)', output: 'GCD(0, a) = |a| → 9' }
    ],
    defaultInput: '48, 18'
  },
  'sieve-eratosthenes': {
    statement: `The Sieve of Eratosthenes finds all prime numbers up to n in O(n log log n) time.

**Algorithm:**
1. Create boolean array isPrime[0..n], initialize all true
2. Mark 0, 1 as false (not prime)
3. For p = 2 to √n:
   If isPrime[p] is true, mark all multiples p², p²+p, p²+2p... as false
4. Remaining true indices are primes

**Why start at p²?** Smaller multiples were already crossed out by smaller primes.

**Time:** O(n log log n) | **Space:** O(n)`,
    examples: [
      { input: 'n = 30', output: 'Primes: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29' },
      { input: 'n = 10', output: '2, 3, 5, 7' }
    ],
    defaultInput: '30'
  },
  'bit-operations': {
    statement: `Bit manipulation uses bitwise operators to solve problems efficiently. Each operation works in O(1) time.

**Common Tricks:**
- n & 1: Check if n is odd (LSB is 1)
- n & (n - 1): Clear lowest set bit
- n & -n: Isolate lowest set bit
- n ^ (n - 1): Get mask of trailing 1s
- 1 << i: Create mask with bit i set
- n & (1 << i): Check if bit i is set
- n | (1 << i): Set bit i
- n & ~(1 << i): Clear bit i
- n ^ (1 << i): Toggle bit i

**Applications:** Count set bits, check power of two, swap without temp, find unique element in pairs`,
    examples: [
      { input: 'countSetBits(13)', output: '13 = 1101₂ → 3 set bits' },
      { input: 'isPowerOfTwo(16)', output: '16 & 15 = 0 → true' },
      { input: '13 & (13 - 1)', output: '1101 & 1100 = 1100 (12) - clears lowest set bit' }
    ],
    defaultInput: '13'
  },
  'modular-arithmetic': {
    statement: `Modular arithmetic performs operations with remainders modulo m. Essential for large numbers and cryptography.

**Key Properties:**
- (a + b) % m = ((a % m) + (b % m)) % m
- (a × b) % m = ((a % m) × (b % m)) % m
- aᵇ % m = ((a % m)ᵇ) % m

**Modular Exponentiation (Fast Power):** O(log b)
- If b is even: square base, halve exponent
- If b is odd: multiply result by base, then square base, halve exponent
- Repeat until exponent = 0

**Use long/BigInteger to avoid overflow** when modulus ≈ 10⁹`,
    examples: [
      { input: '2¹⁰ mod 1000', output: '2¹⁰ = 1024, 1024 % 1000 = 24' },
      { input: '3¹³ mod 7', output: '3⁶ ≡ 1 (mod 7), 3¹³ = (3⁶)² × 3 ≡ 1 × 3 = 3' }
    ],
    defaultInput: '2, 10, 1000'
  },
  // Unit 02: Arrays and Strings
  'prefix-sums': {
    statement: `Prefix sums allow O(1) range sum queries after O(n) preprocessing.

**Build:** prefix[i] = sum of arr[0..i-1]
prefix[0] = 0
prefix[i+1] = prefix[i] + arr[i]

**Query:** sum of arr[l..r] = prefix[r+1] - prefix[l]

**Variations:** 2D prefix sums, prefix XOR, prefix products (with modular inverse)`,
    examples: [
      { input: 'arr = [1, 2, 3, 4, 5], query [1, 3]', output: 'prefix = [0,1,3,6,10,15], sum = 15-1=14' },
      { input: 'arr = [2, 4, 6, 8], query [0, 2]', output: 'prefix = [0,2,6,12,20], sum = 12-0=12' }
    ],
    defaultInput: '[1, 2, 3, 4, 5], 1, 3'
  },
  'move-zeroes': {
    statement: `Move all zeros to the end while maintaining relative order of non-zero elements. In-place, O(n) time, O(1) space.

**Two-pointer approach:**
- slow pointer: position to place next non-zero
- fast pointer: scans array
- When fast finds non-zero: swap with slow, increment slow
- After scan: all non-zeros at front, zeros at end`,
    examples: [
      { input: '[0, 1, 0, 3, 12]', output: '[1, 3, 12, 0, 0]' },
      { input: '[0, 0, 1]', output: '[1, 0, 0]' }
    ],
    defaultInput: '[0, 1, 0, 3, 12]'
  },
  'longest-substring': {
    statement: `Find length of longest substring without repeating characters.

**Sliding Window + Hash Set:**
- Expand right pointer, add chars to set
- If duplicate found: contract left pointer, remove chars from set
- Track max window size

**Time:** O(n) - each char visited at most twice
**Space:** O(min(m, n)) where m = charset size`,
    examples: [
      { input: '"abcabcbb"', output: '3 ("abc")' },
      { input: '"bbbbb"', output: '1 ("b")' },
      { input: '"pwwkew"', output: '3 ("wke")' }
    ],
    defaultInput: 'abcabcbb'
  },
  'subarray-sum-k': {
    statement: `Count subarrays with sum exactly equal to k. Can handle negative numbers.

**Prefix Sum + Hash Map:**
- Track running sum
- For each sum, check if (sum - k) exists in map
- If yes, those subarrays ending here have sum k
- Update map with current sum count`,
    examples: [
      { input: '[1, 1, 1], k = 2', output: '2 (subarrays: [1,1] at indices 0-1 and 1-2)' },
      { input: '[1, 2, 3], k = 3', output: '2 ([1,2] and [3])' }
    ],
    defaultInput: '[1, 1, 1], 2'
  },
  // Unit 03: Searching and Sorting
  'linear-search': {
    statement: `Linear search checks each element sequentially until target is found or end reached.

**Time:** O(n) worst, O(1) best | **Space:** O(1)
**Works on:** Sorted or unsorted arrays
**Optimization:** Sentinel (append target at end to avoid bounds check)`,
    examples: [
      { input: '[5, 2, 9, 1, 5, 6], target = 9', output: 'Index 2' },
      { input: '[1, 3, 5, 7], target = 4', output: '-1 (not found)' }
    ],
    defaultInput: '[5, 2, 9, 1, 5, 6], 9'
  },
  'lower-upper-bounds': {
    statement: `Binary search variants to find boundaries:

**Lower Bound:** First index where arr[i] ≥ target (first occurrence if exists, else insertion point)
**Upper Bound:** First index where arr[i] > target (index after last occurrence)

**First Occurrence:** lowerBound(target)
**Last Occurrence:** upperBound(target) - 1
**Count:** upperBound(target) - lowerBound(target)`,
    examples: [
      { input: '[1, 2, 4, 4, 4, 5, 6], target = 4', output: 'lower=2, upper=5, first=2, last=4, count=3' },
      { input: '[1, 3, 5, 7], target = 4', output: 'lower=2 (insertion point), upper=2' }
    ],
    defaultInput: '[1, 2, 4, 4, 4, 5, 6], 4'
  },
  'rotated-array-search': {
    statement: `Search in a sorted array that has been rotated at some pivot. One half is always sorted.

**Modified Binary Search:**
1. Check if left half [lo..mid] is sorted (arr[lo] ≤ arr[mid])
2. If target in sorted half → search there
3. Else search other half
4. Repeat until found or range exhausted

**Time:** O(log n) | **Space:** O(1)`,
    examples: [
      { input: '[4, 5, 6, 7, 0, 1, 2], target = 0', output: 'Index 4' },
      { input: '[4, 5, 6, 7, 0, 1, 2], target = 3', output: '-1 (not found)' }
    ],
    defaultInput: '[4, 5, 6, 7, 0, 1, 2], 0'
  },
  'binary-search-answer': {
    statement: `Binary search on the answer space for optimization problems. Search for minimum/maximum value satisfying a condition.

**Pattern:**
- Search space: [low, high] = [min possible, max possible]
- Check(mid): Can we achieve the goal with this value?
- If yes: try smaller (high = mid - 1)
- If no: need larger (low = mid + 1)

**Examples:** Min max subarray sum, painters partition, book allocation, min days to make bouquets`,
    examples: [
      { input: 'Split [7,2,5,10,8] into 2 subarrays, minimize max sum', output: '18 (split: [7,2,5] and [10,8])' },
      { input: 'Books [10,20,30,40], 2 students, min max pages', output: '60 (student 1: 10+20+30=60, student 2: 40)' }
    ],
    defaultInput: '[7, 2, 5, 10, 8], 2'
  },
  'bubble-sort': {
    statement: `Bubble Sort repeatedly steps through the array, compares adjacent pairs, and swaps them if they are in the wrong order. Each pass bubbles the largest unsorted element to its final position at the end.

**Algorithm:**
for i = 0 to n-2:
  swapped = false
  for j = 0 to n-2-i:
    if arr[j] > arr[j+1]: swap(arr[j], arr[j+1]); swapped = true
  if not swapped: break   // already sorted

**Time:** O(n²) worst/average, O(n) best (already sorted) | **Space:** O(1) | **Stable:** Yes`,
    examples: [
      { input: '[5, 2, 9, 1, 5, 6]', output: '[1, 2, 5, 5, 6, 9]' },
      { input: '[3, 1, 4, 1, 5]', output: '[1, 1, 3, 4, 5]' }
    ],
    defaultInput: '[5, 2, 9, 1, 5, 6]',
    approachTitle: 'Repeatedly Swap Neighbours — Bubble the Largest to the End',
    approachDesc: 'In each pass, compare adjacent elements and swap them if out of order. The largest unsorted element bubbles to the end of the pass, so the sorted region grows from the right. Stop early when a pass makes no swaps.',
    why: '<b class="why-q">Why does it work?</b> After each pass, the maximum of the unsorted part sits at the end and never moves again, so the unsorted region shrinks by one. <b class="why-q">Why stop early?</b> A pass with no swaps means every adjacent pair is already in order — the whole array is sorted, so remaining passes are wasted work.',
    stages: ['Initialize', 'Compare', 'Swap', 'Sorted']
  },
  'insertion-sort': {
    statement: `Insertion sort builds sorted array one element at a time by inserting each element into its correct position in the sorted portion.

**Algorithm:**
for i = 1 to n-1:
  key = arr[i]
  j = i - 1
  while j ≥ 0 and arr[j] > key:
    arr[j+1] = arr[j]  // shift right
    j--
  arr[j+1] = key

**Time:** O(n²) worst/average, O(n) best (already sorted)
**Space:** O(1) | **Stable:** Yes | **Adaptive:** Yes`,
    examples: [
      { input: '[5, 2, 9, 1, 5, 6]', output: '[1, 2, 5, 5, 6, 9]' },
      { input: '[3, 1, 4, 1, 5]', output: '[1, 1, 3, 4, 5]' }
    ],
    defaultInput: '[5, 2, 9, 1, 5, 6]'
  },
  // Unit 04: Recursion and Backtracking
  'recursion-basics': {
    statement: `Recursion solves problems by breaking them into smaller instances of the same problem.

**Three Parts:**
1. Base case: Simple case that stops recursion
2. Recursive case: Break problem into smaller subproblems
3. Combine: Merge results from subproblems

**Call Stack:** Each call creates a frame (local vars, return address). Depth = recursion depth.

**Common Patterns:**
- Factorial: n! = n × (n-1)!, base: 0! = 1
- Fibonacci: F(n) = F(n-1) + F(n-2), base: F(0)=0, F(1)=1
- Sum array: sum(i) = arr[i] + sum(i+1), base: i == n → 0`,
    examples: [
      { input: 'factorial(5)', output: '120 (5×4×3×2×1)' },
      { input: 'fib(6)', output: '8 (0,1,1,2,3,5,8)' }
    ],
    defaultInput: '5'
  },
  'subsets': {
    statement: `Generate all 2ⁿ subsets of a set. Two approaches:

**1. Backtracking (Choose/Don't Choose):**
At each index: include element or exclude it. 2ⁿ leaves in recursion tree.

**2. Bitmask (Iterative):**
For mask = 0 to 2ⁿ-1: include element i if mask's i-th bit is set.

**Time:** O(n × 2ⁿ) | **Space:** O(n) for recursion / O(1) for iterative`,
    examples: [
      { input: '[1, 2, 3]', output: '[], [1], [2], [3], [1,2], [1,3], [2,3], [1,2,3]' },
      { input: '[1, 2]', output: '[], [1], [2], [1,2]' }
    ],
    defaultInput: '[1, 2, 3]'
  },
  'permutations': {
    statement: `Generate all n! permutations of an array.

**Backtracking with Swapping:**
- Fix element at index start by swapping with each i ≥ start
- Recurse on start + 1
- Backtrack: swap back to restore array

**Time:** O(n × n!) | **Space:** O(n) recursion`,
    examples: [
      { input: '[1, 2, 3]', output: '[1,2,3], [1,3,2], [2,1,3], [2,3,1], [3,2,1], [3,1,2]' },
      { input: '[1, 2]', output: '[1,2], [2,1]' }
    ],
    defaultInput: '[1, 2, 3]'
  },
  'combinations': {
    statement: `Generate all C(n, k) combinations of k elements from n.

**Backtracking:**
- Choose elements in increasing order to avoid duplicates
- At each step: pick next element from remaining, recurse
- When current size = k: add to result

**Time:** O(k × C(n, k)) | **Space:** O(k) recursion`,
    examples: [
      { input: 'n=4, k=2', output: '[1,2], [1,3], [1,4], [2,3], [2,4], [3,4]' },
      { input: 'n=3, k=2', output: '[1,2], [1,3], [2,3]' }
    ],
    defaultInput: '4, 2'
  },
  'backtracking-basics': {
    statement: `Backtracking is a systematic way to explore all valid configurations using the **Choose → Explore → Unchoose** pattern.

**Template:**
* if solution complete: add to results; return
* for each choice from current state:
    * make choice (Choose)
    * recurse with new state (Explore)
    * undo choice (Unchoose)

**Key Insight:** Prune early when constraints violated. Works for: subsets, permutations, combinations, N-Queens, Sudoku, word search`,
    examples: [
      { input: 'Generate valid parentheses for n=2', output: '["(())", "()()"]' },
      { input: '4-Queens problem', output: '2 solutions' }
    ],
    defaultInput: '2'
  },
  'combination-sum': {
    statement: `Find all unique combinations of candidates that sum to target. Elements can be reused unlimited times.

**Backtracking with Pruning:**
- Sort candidates
- At each step: try including current candidate (can reuse)
- If sum > target: prune (return)
- If sum == target: add to results
- Continue from same index (reuse allowed)`,
    examples: [
      { input: 'candidates = [2, 3, 6, 7], target = 7', output: '[[2,2,3], [7]]' },
      { input: '[2, 3, 5], target = 8', output: '[[2,2,2,2], [2,3,3], [3,5]]' }
    ],
    defaultInput: '[2, 3, 6, 7], 7'
  },
  'word-search': {
    statement: `Find if a word exists in a 2D grid by moving horizontally/vertically. Each cell used at most once.

**DFS with Backtracking:**
- Start DFS from every cell matching first character
- Mark visited by temporarily modifying cell
- Explore 4 directions (up, down, left, right)
- Backtrack: restore cell value
- Time: O(m × n × 4ᴸ) where L = word length`,
    examples: [
      { input: 'board=[["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word="ABCCED"', output: 'true' },
      { input: 'same board, word="SEE"', output: 'true' },
      { input: 'same board, word="ABCB"', output: 'false' }
    ],
    defaultInput: 'ABCCED'
  },
  // Unit 05: Linked Lists
  'singly-linked-list': {
    statement: `Singly linked list: each node has value and next pointer. Traversal is one-way.

**Operations:**
- Traversal: O(n)
- Insert at head: O(1)
- Insert at tail: O(n) without tail pointer
- Delete at position: O(n) (need prev node)
- Reverse: Iterative (3 pointers) or Recursive
- Find middle: Slow/fast pointers
- Cycle detection: Floyd's Tortoise & Hare`,
    examples: [
      { input: '[1, 2, 3, 4, 5]', output: 'Reverse: [5, 4, 3, 2, 1]' },
      { input: '[1, 2, 3, 4, 5]', output: 'Middle: 3' }
    ],
    defaultInput: '[1, 2, 3, 4, 5]'
  },
  'doubly-linked-list': {
    statement: `Doubly linked list: each node has prev and next pointers. Can traverse both directions.

**Advantages over Singly:**
- Delete known node in O(1) (no need for prev)
- Insert before/after known node in O(1)
- Traverse backwards from tail
- More memory (extra pointer)`,
    examples: [
      { input: '[1, 2, 3]', output: 'Forward: 1⇄2⇄3, Backward: 3⇄2⇄1' }
    ],
    defaultInput: '[1, 2, 3]'
  },
  // Unit 06: Stacks and Queues
  'stack-operations': {
    statement: `Stack (LIFO): push, pop, peek, size, isEmpty. Java: ArrayDeque, Python: list, C++: stack.

**Operations:** O(1) each
**Applications:** Function call stack, expression evaluation, backtracking, undo`,
    examples: [
      { input: 'push 1, push 2, push 3, pop', output: '2 (stack: [1, 2])' }
    ],
    defaultInput: 'push 1, push 2, push 3, pop'
  },
  'queue-operations': {
    statement: `Queue (FIFO): enqueue (rear), dequeue (front), peek, size. Java: ArrayDeque, Python: deque, C++: queue.

**Operations:** O(1) each
**Applications:** BFS, task scheduling, cache`,
    examples: [
      { input: 'enqueue 1, enqueue 2, enqueue 3, dequeue', output: '1 (queue: [2, 3])' }
    ],
    defaultInput: 'enqueue 1, enqueue 2, enqueue 3, dequeue'
  },
  'deque-operations': {
    statement: `Deque (Double-Ended Queue): add/remove from both ends. Java: ArrayDeque, Python: deque, C++: deque.

**Operations:** O(1) addFirst, addLast, removeFirst, removeLast, peekFirst, peekLast
**Use cases:** Sliding window max, palindrome check`,
    examples: [
      { input: 'addFirst 1, addLast 2, addFirst 3, removeFirst, removeLast', output: 'Removed: 3, then 2. Remaining: [1]' }
    ],
    defaultInput: 'addFirst 1, addLast 2, addFirst 3, removeFirst, removeLast'
  },
  'balanced-parentheses': {
    statement: `Check if string of brackets is valid: every opening has matching closing in correct order.

**Stack Algorithm:**
- Push opening brackets: (, {, [
- For closing: pop and check match
- If mismatch or stack empty on close → invalid
- At end: stack must be empty

**Time:** O(n) | **Space:** O(n)`,
    examples: [
      { input: '"({[]})"', output: 'Valid' },
      { input: '"([)]"', output: 'Invalid (mismatch)' },
      { input: '"((("', output: 'Invalid (stack not empty)' }
    ],
    defaultInput: '({[]})'
  },
  'monotonic-stack': {
    statement: `Monotonic stack maintains elements in sorted order (increasing/decreasing). Solves "next greater/smaller element" problems in O(n).

**Next Greater Element:**
- Process left to right
- While stack top < current: pop, current is NGE for popped index
- Push current index
- Remaining in stack have no NGE

**Time:** O(n) - each element pushed/popped once`,
    examples: [
      { input: '[2, 1, 4, 3]', output: 'NGE: [4, 4, -1, -1]' },
      { input: '[1, 3, 2, 4]', output: '[3, 4, 4, -1]' }
    ],
    defaultInput: '[2, 1, 4, 3]'
  },
  'sliding-window-max': {
    statement: `Find maximum in each sliding window of size k.

**Monotonic Deque:**
- Maintain deque of indices in decreasing value order
- Remove indices outside window from front
- Remove smaller elements from back
- Front always has window max

**Time:** O(n) - each element added/removed once`,
    examples: [
      { input: '[1, 3, -1, -3, 5, 3, 6, 7], k = 3', output: '[3, 3, 5, 5, 6, 7]' }
    ],
    defaultInput: '[1, 3, -1, -3, 5, 3, 6, 7], 3'
  },
  'next-greater-element': {
    statement: `Find next greater element for each element in circular array (or linear).

**Circular Array Approach:**
- Process 2n-1 to 0
- Use modulo for index
- Stack maintains decreasing sequence
- For each: pop ≤ current, top is NGE

**Time:** O(n) | **Space:** O(n)`,
    examples: [
      { input: '[1, 2, 1]', output: '[2, -1, 2]' },
      { input: '[1, 2, 3, 4, 3]', output: '[2, 3, 4, -1, 4]' }
    ],
    defaultInput: '[1, 2, 1]'
  },
  // Unit 07: Hashing
  'hash-map-basics': {
    statement: `Hash Map (Dictionary) provides O(1) average insert, lookup, delete.

**Operations:**
- put(key, value): insert/update
- get(key): lookup
- remove(key): delete
- containsKey(key): check existence

**Collision Handling:** Chaining (linked lists) or open addressing
**Load Factor:** Resize when size/capacity > 0.75
**Java:** HashMap, **Python:** dict, **C++:** unordered_map`,
    examples: [
      { input: 'put("apple", 1), put("banana", 2), get("apple")', output: '1' }
    ],
    defaultInput: 'apple:1, banana:2'
  },
  'frequency-table': {
    statement: `Count occurrences of each element using hash map.

**Pattern:** map[key] = map.get(key, 0) + 1

**Applications:** Find duplicates, mode, anagram check, frequency sort`,
    examples: [
      { input: '[1, 2, 2, 3, 3, 3]', output: '{1:1, 2:2, 3:3}' }
    ],
    defaultInput: '[1, 2, 2, 3, 3, 3]'
  },
  'prefix-sum-map': {
    statement: `Count subarrays with sum = k using prefix sums + hash map.

**Key Idea:** If prefix[j] - prefix[i] = k, then subarray (i, j] has sum k.
- Maintain map of prefix sum → count
- For each prefix sum, add count of (prefix - k)
- O(n) time, O(n) space`,
    examples: [
      { input: '[1, 1, 1], k = 2', output: '2 ([1,1] at 0-1 and 1-2)' }
    ],
    defaultInput: '[1, 1, 1], 2'
  },
  'two-sum': {
    statement: `Find two indices that add up to target.

**Hash Map Solution:** O(n)
- For each number: check if complement (target - num) exists in map
- If yes: return indices
- Else: store current number with index

**Time:** O(n) | **Space:** O(n)`,
    examples: [
      { input: '[2, 7, 11, 15], target = 9', output: '[0, 1]' }
    ],
    defaultInput: '[2, 7, 11, 15], 9'
  },
  'group-anagrams': {
    statement: `Group strings that are anagrams (same letters, different order).

**Key:** Sort characters or use character count as canonical key.
- All anagrams have same sorted string
- Map: sorted string → list of anagrams

**Time:** O(n × m log m) where m = max string length`,
    examples: [
      { input: '["eat", "tea", "tan", "ate", "nat", "bat"]', output: '[["eat","tea","ate"],["tan","nat"],["bat"]]' }
    ],
    defaultInput: '["eat", "tea", "tan", "ate", "nat", "bat"]'
  },
  'longest-consecutive': {
    statement: `Find longest consecutive sequence in unsorted array. O(n) using HashSet.

**Key Insight:** Only start counting from sequence beginnings (numbers with no predecessor).
- Put all numbers in HashSet
- For each number: if (num - 1) not in set → it's a sequence start
- Count consecutive numbers from there

**Time:** O(n) | **Space:** O(n)`,
    examples: [
      { input: '[100, 4, 200, 1, 3, 2]', output: '4 (sequence: 1,2,3,4)' }
    ],
    defaultInput: '[100, 4, 200, 1, 3, 2]'
  },
  // Unit 08: Trees and BSTs
  'tree-height-diameter': {
    statement: `**Height:** Longest path from root to leaf (edges). Null = -1.
    **Diameter:** Longest path between any two nodes.

**Single DFS computes both:**
- Height(node) = 1 + max(height(left), height(right))
- Diameter through node = 2 + height(left) + height(right)
- Track global max diameter`,
    examples: [
      { input: 'Tree: 1→2→3, 1→4', output: 'Height=2, Diameter=3 (path 3-2-1-4)' }
    ],
    defaultInput: ''
  },
  'tree-balance': {
    statement: `Height-balanced tree: for every node, |height(left) - height(right)| ≤ 1.

**Post-order Check:**
- Return height if balanced, -1 if unbalanced
- Early exit on first imbalance
- O(n) time, O(h) space`,
    examples: [
      { input: 'Balanced tree: 1→2,3', output: 'Balanced' },
      { input: 'Unbalanced: 1→2→3→4 (chain)', output: 'Not balanced' }
    ],
    defaultInput: ''
  },
  'lca': {
    statement: `Lowest Common Ancestor: lowest node that has both p and q as descendants.

**Binary Tree:** Post-order traversal. If node is p or q → return it. If left and right both non-null → this is LCA.
**BST:** Use ordering. If both < root → go left. If both > root → go right. Else root is LCA.`,
    examples: [
      { input: 'Tree: 3(5,1), 5(6,2), 1(0,8), 2(7,4), p=5, q=1', output: 'LCA = 3' }
    ],
    defaultInput: '5, 1'
  },
  'bst-search-insert': {
    statement: `BST Property: left < root < right. Enables O(h) search/insert.

**Search:** Compare with root, go left/right.
**Insert:** Find null position, attach new node.
**Delete:** 3 cases - leaf, one child, two children (replace with inorder successor).

**Time:** O(h) = O(log n) balanced, O(n) skewed`,
    examples: [
      { input: 'Insert 5 into [4, 2, 7, 1, 3]', output: 'Tree with 5 as right child of 4' }
    ],
    defaultInput: '5'
  },
  'bst-validate': {
    statement: `Validate BST using inorder traversal (must be strictly increasing) or range validation.

**Range Method:** Each node must be in (min, max) range.
- Root: (-∞, +∞)
- Left child: (min, parent.val)
- Right child: (parent.val, max)

**Time:** O(n) | **Space:** O(h)`,
    examples: [
      { input: '[2, 1, 3]', output: 'Valid BST' },
      { input: '[5, 1, 4, null, null, 3, 6]', output: 'Invalid (3 in right subtree of 4 but < 5)' }
    ],
    defaultInput: '[2, 1, 3]'
  },
  'bst-kth-smallest': {
    statement: `Find k-th smallest in BST. Inorder traversal gives sorted order.

**Iterative Inorder:** Use explicit stack. Stop at k-th element.
- Push all left descendants
- Pop (visit), decrement k
- If k == 0: return value
- Move to right

**Time:** O(h + k) | **Space:** O(h)`,
    examples: [
      { input: 'BST: 5(3,6), 3(2,4), 2(1), k=3', output: '3' }
    ],
    defaultInput: '3'
  },
  // Unit 09: Heaps
  'priority-queue': {
    statement: `PriorityQueue (Min Heap by default). O(log n) for add/peek/poll. Custom comparator for max heap.

**Operations:** add/offer, peek, poll, size, isEmpty
**Use cases:** Dijkstra, Huffman coding, Kth largest, merging k lists`,
    examples: [
      { input: 'add 5, add 2, add 8, peek, poll, peek', output: '2, then 5' }
    ],
    defaultInput: '5, 2, 8'
  },
  'kth-largest': {
    statement: `Find k-th largest element using min-heap of size k.

**Algorithm:**
- Maintain min-heap of size k
- For each element: push, if size > k pop
- Root is k-th largest

**Time:** O(n log k) | **Space:** O(k)`,
    examples: [
      { input: '[3, 2, 1, 5, 6, 4], k = 2', output: '5' }
    ],
    defaultInput: '[3, 2, 1, 5, 6, 4], 2'
  },
  'merge-sorted-lists': {
    statement: `Merge two sorted linked lists into one sorted list, reusing the existing nodes.

**Method:** keep a dummy head node for the result. Repeatedly compare the front nodes of both lists, attach the smaller one to the result, and advance that list. When one list ends, attach the whole remainder of the other.

**Example:** 1 -> 2 -> 4 and 1 -> 3 -> 4 become 1 -> 1 -> 2 -> 3 -> 4 -> 4. Time O(m + n), extra space O(1) (no new nodes, just rewiring).

**Note:** merging *k* lists is a different problem — see Merge K Sorted Lists (heap-based) in the Heaps unit.`,
    examples: [
      { input: '1 -> 2 -> 4  and  1 -> 3 -> 4', output: '1 -> 1 -> 2 -> 3 -> 4 -> 4' }
    ],
    defaultInput: '[[1,3,5],[2,4,6]]'
  },
  // Unit 10: Graphs
  'dfs': {
    statement: `DFS explores as deep as possible before backtracking. Recursive or explicit stack.

**Applications:** Topological sort, cycle detection, connected components, path finding
**Time:** O(V + E) | **Space:** O(V) recursion stack`,
    examples: [
      { input: 'Graph: A-B, A-C, B-D, B-E, C-F, start=A', output: 'A, B, D, E, C, F' }
    ],
    defaultInput: 'A'
  },
  'connected-components': {
    statement: `Find all connected components in undirected graph.

**Algorithm:** DFS/BFS from each unvisited node. Each traversal = one component.
**Time:** O(V + E) | **Space:** O(V)`,
    examples: [
      { input: 'Edges: A-B, C-D, D-E, F-G', output: 'Components: [A,B], [C,D,E], [F,G]' }
    ],
    defaultInput: ''
  },
  'cycle-detection-graph': {
    statement: `Detect cycles in graphs.

**Undirected:** DFS with parent tracking. Visited neighbor ≠ parent → cycle.
**Directed:** DFS with 3 states: 0=unvisited, 1=visiting (on stack), 2=visited. Back edge to state 1 → cycle.`,
    examples: [
      { input: 'A-B, B-C, C-A', output: 'Cycle detected' },
      { input: 'A-B, B-C, C-D', output: 'No cycle' }
    ],
    defaultInput: ''
  },
  'topological-sort': {
    statement: `Topological ordering of DAG: each node before all nodes it points to.

**Kahn's Algorithm (BFS):**
1. Compute indegree of all nodes
2. Queue nodes with indegree 0
3. Pop, add to result, decrement neighbors' indegree
3. If neighbor indegree becomes 0, enqueue
4. If result size < V → cycle exists

**Time:** O(V + E) | **Space:** O(V)`,
    examples: [
      { input: 'A→C, B→C, C→D, D→E', output: 'A, B, C, D, E (or B, A, C, D, E)' }
    ],
    defaultInput: ''
  },
  'dijkstra': {
    statement: `Dijkstra's algorithm: shortest paths from source in weighted graph with non-negative edges.

**Algorithm:**
1. Initialize dist[source] = 0, others = ∞
2. Min-heap of (dist, node)
3. Pop min, if stale continue
4. For each neighbor: relax edge (if dist[u] + w < dist[v] → update)
5. Repeat until heap empty

**Time:** O(E log V) | **Space:** O(V)`,
    examples: [
      { input: 'A-B(4), A-C(2), B-C(1), B-D(5), C-D(3), source=A', output: 'A:0, B:3, C:2, D:5' }
    ],
    defaultInput: ''
  },
  'disjoint-sets': {
    statement: `Disjoint Set Union (Union-Find): manage disjoint sets with near O(1) operations.

**Operations:**
- find(x): return root with path compression
- union(x, y): merge by rank/size

**Time:** O(α(n)) ≈ O(1) amortized
**Applications:** Kruskal's MST, cycle detection, connected components`,
    examples: [
      { input: 'n=5, unions: (0,1), (2,3), (0,2), find(0), find(4)', output: '0,1,2,3 connected; 4 separate' }
    ],
    defaultInput: ''
  },
  'number-of-islands': {
    statement: `Count islands in 2D grid ('1' = land, '0' = water). Connected 4-directionally.

**Algorithm:** Iterate all cells. If '1': DFS/BFS to mark entire island as '0', increment count.
**Time:** O(m×n) | **Space:** O(m×n) worst case`,
    examples: [
      { input: '["11000","11000","00100","00011"]', output: '3' }
    ],
    defaultInput: ''
  },
  'course-schedule': {
    statement: `Can finish all courses? Equivalent to: Is there a valid topological order? (No cycles in directed graph).

**Kahn's Algorithm:** Count courses with indegree 0, process, decrement neighbors.
If processed count == numCourses → can finish.
**Time:** O(V + E) | **Space:** O(V)`,
    examples: [
      { input: 'numCourses=4, prerequisites=[[1,0],[2,0],[3,1],[3,2]]', output: 'true (order: 0,1,2,3 or 0,2,1,3)' }
    ],
    defaultInput: ''
  },
  // Unit 11: Greedy
  'greedy-choice': {
    statement: `Greedy algorithms make locally optimal choice at each step. Works when problem has:
1. Greedy choice property: local optimum → global optimum
2. Optimal substructure: optimal solution contains optimal subsolutions

**Proof:** Exchange argument - any optimal solution can be transformed to greedy solution without worsening.`,
    examples: [
      { input: 'Activities: [1,4],[3,5],[0,6],[5,7],[8,9] (sorted by end)', output: 'Select 4 activities' }
    ],
    defaultInput: ''
  },
  'interval-scheduling': {
    statement: `Maximum non-overlapping intervals = Activity Selection.

**Greedy:** Sort by end time, pick earliest finishing that doesn't overlap.
**Proof:** Exchange argument - any optimal solution can be transformed to greedy.

**Merge Intervals:** Sort by start, merge overlapping by extending end.`,
    examples: [
      { input: '[[1,3],[2,6],[8,10],[15,18]]', output: '[[1,6],[8,10],[15,18]]' }
    ],
    defaultInput: ''
  },
  'meeting-rooms': {
    statement: `**Meeting Rooms I:** Can attend all? Sort by start, check overlap.
**Meeting Rooms II:** Min rooms = max concurrent meetings.
Sort starts and ends separately. Two pointers: if start < end → need room, else free room.`,
    examples: [
      { input: '[[0,30],[5,10],[15,20]]', output: 'I: false, II: 2 rooms' }
    ],
    defaultInput: ''
  },
  // Unit 12: Dynamic Programming
  'dp-basics': {
    statement: `DP solves problems with:
1. **Optimal Substructure:** Optimal solution contains optimal subsolutions
2. **Overlapping Subproblems:** Same subproblems solved repeatedly

**Two Approaches:**
- Memoization (Top-Down): Recursion + cache
- Tabulation (Bottom-Up): Fill table iteratively

**Fibonacci Example:** F(n) = F(n-1) + F(n-2)`,
    examples: [
      { input: 'fib(5)', output: '5 (0,1,1,2,3,5)' }
    ],
    defaultInput: '5'
  },
  'memoization': {
    statement: `Top-down DP: Recursive function + cache (Map/array).
Check cache before computing. Store result after computing.
Avoids exponential blowup of naive recursion.`,
    examples: [
      { input: 'Grid paths from (0,0) to (2,2)', output: '6 paths' }
    ],
    defaultInput: ''
  },
  'tabulation': {
    statement: `Bottom-up DP: Fill table iteratively from base cases up.
No recursion, no stack overflow, better cache locality.
Fill order: base cases → target.`,
    examples: [
      { input: 'Grid paths (3×3)', output: '6 paths' }
    ],
    defaultInput: ''
  },
  'space-optimization': {
    statement: `Reduce DP space: if dp[i] only depends on previous row/column, use rolling array or variables.

**Fibonacci:** O(n) → O(1) using two variables
**Grid DP:** O(mn) → O(min(m,n)) using 1D array`,


    examples: [
      { input: 'Fibonacci 10', output: '55' }
    ],
    defaultInput: '10'
  },
  'climbing-stairs': {
    statement: `Ways to climb n steps taking 1 or 2 steps at a time. Same as Fibonacci!

**Recurrence:** dp[i] = dp[i-1] + dp[i-2]
**Base:** dp[1]=1, dp[2]=2
**Optimized:** O(1) space with two variables`,
    examples: [
      { input: 'n = 5', output: '8 ways (1,1,1,1,1 / 1,1,1,2 / 1,2,1,1 / 2,1,1,1 / 1,2,2 / 2,1,2 / 2,2,1 / 2,2)' }
    ],
    defaultInput: '5'
  },
  'house-robber': {
    statement: `Max money from non-adjacent houses. Cannot rob adjacent.

**Recurrence:** dp[i] = max(dp[i-1], dp[i-2] + nums[i])
- Rob current: add to dp[i-2]
- Skip current: dp[i-1]

**Optimized:** O(1) space with two variables`,
    examples: [
      { input: '[2, 7, 9, 3, 1]', output: '12 (rob houses 0, 2, 4: 2+9+1=12)' }
    ],
    defaultInput: '[2, 7, 9, 3, 1]'
  },
  'coin-change': {
    statement: `Minimum coins to make amount. Unlimited coins of each denomination.

**DP:** dp[i] = min coins for amount i.
dp[0] = 0, dp[i] = min(dp[i], dp[i-coin] + 1) for each coin ≤ i.

**Time:** O(amount × coins) | **Space:** O(amount)`,
    examples: [
      { input: 'coins=[1,2,5], amount=11', output: '3 (5+5+1)' }
    ],
    defaultInput: '[1, 2, 5], 11'
  },
  'lcs': {
    statement: `Longest Common Subsequence of two strings.

**DP:** dp[i][j] = LCS of s1[0..i-1] and s2[0..j-1]
- Match: dp[i][j] = dp[i-1][j-1] + 1
- Mismatch: dp[i][j] = max(dp[i-1][j], dp[i][j-1])

**Time:** O(mn) | **Space:** O(mn) or O(min(m,n))`,
    examples: [
      { input: '"ABCBDAB", "BDCABA"', output: '4 ("BCBA" or "BDAB")' }
    ],
    defaultInput: '"ABCBDAB", "BDCABA"'
  },
  'lis': {
    statement: `Longest Increasing Subsequence length.

**O(n log n) with Patience Sorting:**
Maintain 'tails' array where tails[i] = smallest ending value of LIS of length i+1.
For each num: binary search in tails, replace or append.

**Time:** O(n log n) | **Space:** O(n)`,
    examples: [
      { input: '[10, 9, 2, 5, 3, 7, 101, 18]', output: '4 (2, 3, 7, 101 or 2, 5, 7, 101)' }
    ],
    defaultInput: '[10, 9, 2, 5, 3, 7, 101, 18]'
  },
  'knapsack': {
    statement: `0/1 Knapsack: max value with weight limit W. Each item: take or skip.

**DP:** dp[i][w] = max value using first i items with weight w.
dp[i][w] = max(dp[i-1][w], val[i-1] + dp[i-1][w-wt[i-1]]) if wt[i-1] ≤ w

**Optimized:** 1D array, iterate weight backwards.`,
    examples: [
      { input: 'weights=[1,3,4,5], values=[1,4,5,7], capacity=7', output: '9 (take items 2 and 3: weight 3+4=7, value 4+5=9)' }
    ],
    defaultInput: ''
  },
  'grid-dp': {
    statement: `Grid path problems on 2D matrix.

**Min Path Sum:** dp[i][j] = min(dp[i-1][j], dp[i][j-1]) + grid[i][j]
**Unique Paths:** dp[i][j] = dp[i-1][j] + dp[i][j-1]
**Time:** O(mn) | **Space:** O(n) with rolling row`,
    examples: [
      { input: '[[1,3,1],[1,5,1],[4,2,1]]', output: '7 (1→3→1→1→1)' }
    ],
    defaultInput: ''
  },
  // Unit 13: Advanced
  'trie': {
    statement: `Trie (Prefix Tree): stores strings for fast prefix queries.

**Structure:** Each node = character, path from root = prefix, isEnd marks word.
**Operations:** Insert O(L), Search O(L), StartsWith O(L) where L = word length.
**Applications:** Autocomplete, spell check, IP routing`,
    examples: [
      { input: 'Insert: apple, app, apricot, banana. Search: "app"', output: 'Found as prefix and complete word' }
    ],
    defaultInput: ''
  },
  'mst': {
    statement: `Minimum Spanning Tree: connects all vertices with minimum total edge weight.

**Prim's:** Grow tree from arbitrary vertex. Always add min weight edge crossing cut.
**Kruskal's:** Sort edges by weight. Add if no cycle (DSU).
**Time:** O(E log V) | **Space:** O(V + E)`,
    examples: [
      { input: 'Graph with edges A-B(4), A-C(2), B-C(1), B-D(5), C-D(8), C-E(10), D-E(2), D-Z(6), E-Z(2)', output: 'MST edges: A-C(2), B-C(1), D-E(2), D-Z(6), E-Z(2) = total 13' }
    ],
    defaultInput: ''
  },
  'bellman-ford': {
    statement: `Shortest paths with negative edge weights. Detects negative cycles.

**Algorithm:** Relax all edges V-1 times. If any edge relaxes on V-th iteration → negative cycle.
**Time:** O(VE) | **Space:** O(V)`,
    examples: [
      { input: 'Edges: A-B(4), A-C(2), B-C(-3), B-D(2), C-D(3), D-E(-1), source=A', output: 'A:0, B:4, C:2, D:5, E:4' }
    ],
    defaultInput: ''
  },
  'fenwick-tree': {
    statement: `Fenwick Tree (Binary Indexed Tree): Point update, prefix sum query in O(log n).

**Operations:**
- update(i, delta): add delta at index i
- query(i): sum[1..i]
- rangeQuery(l, r): query(r) - query(l-1)

**Tree[i] stores sum of range [i - lowbit(i) + 1, i]**
**Time:** O(log n) | **Space:** O(n)`,
    examples: [
      { input: 'Array: [3,2,-1,6,5,4,-3,3,7,2,3]. Query sum[1..5]', output: '3+2-1+6+5=15' }
    ],
    defaultInput: ''
  },
  'segment-tree': {
    statement: `Segment Tree: Range queries and point updates in O(log n).

**Structure:** Tree array of size 4n. Node represents range [l, r].
**Operations:** Build O(n), Query O(log n), Update O(log n)
**Applications:** Range sum/min/max, range add/set`,
    examples: [
      { input: 'Array: [1,3,5,7,9,11]. Query sum[1..4]', output: '3+5+7+9=24' }
    ],
    defaultInput: ''
  },
  'array-traversal': {
    statement: `Traversing an array means visiting every element exactly once, usually with one loop.

**While visiting, you can:** print each element, add it to a running sum, track the maximum, count matching values, and more.

**Why it matters:** almost every array pattern — prefix sums, two pointers, sliding window, Kadane — starts as this one simple pass.`,
    examples: [
      { input: '[5, 2, 9, 1, 5, 6]', output: '0: 5, 1: 2, 2: 9, 3: 1, 4: 5, 5: 6, then sum=28, max=9' },
      { input: '[4, 4, 4]', output: 'sum=12, max=4' }
    ],
    defaultInput: '[5, 2, 9, 1, 5, 6]',
    why: 'One pass touches each element once, so time is O(n) and only a few extra variables (sum, max, index) are needed — O(1) extra space.'
  },
  'frequency-count': {
    statement: `Count how many times each value appears in an array.

**Method:** use a HashMap. For each value x, store count = map.getOrDefault(x, 0) + 1.

**Result:** a table like {1:1, 2:3, 3:3} — each distinct value with its frequency. Time O(n), space O(u) for u distinct values.`,
    examples: [
      { input: '[1, 2, 2, 3, 3, 3]', output: '1:1, 2:2, 3:3' },
      { input: '[1, 2, 2, 3, 3, 3, 2]', output: '1:1, 2:3, 3:3' }
    ],
    defaultInput: '[1, 2, 2, 3, 3, 3, 2]',
    why: 'A hash map gives O(1) average lookup/insert, so counting all n values costs O(n) total instead of comparing every pair.'
  },
  'matrix-traversal': {
    statement: `Traverse a 2D matrix (grid) cell by cell.

**Row-major order:** outer loop over rows, inner loop over columns — visit m[0][0], m[0][1], ..., then the next row. Total cells = rows × cols, so time is O(rows × cols).

**Diagonal:** cells where row == column (r == c) form the main diagonal.`,
    examples: [
      { input: '[[1,2,3],[4,5,6],[7,8,9]]', output: 'Row-major: 1, 2, 3, 4, 5, 6, 7, 8, 9; sum=45; diagonal: 1, 5, 9' }
    ],
    defaultInput: '[[1,2,3],[4,5,6],[7,8,9]]',
    why: 'Two nested loops visit every cell exactly once: O(rows × cols) time and O(1) extra space (besides any output stored).'
  },
  'first-last-occurrence': {
    statement: `In a sorted array with duplicates, find the first and last index of a target value.

**Method:** two binary searches. First search = lower bound (first position where arr[i] >= target). Last search = upper bound − 1 (last position where arr[i] == target).

**Example:** arr = [1, 2, 4, 4, 4, 5, 6], target = 4 → first = 2, last = 4, count = 3. Time O(log n).`,
    examples: [
      { input: '[1, 2, 4, 4, 4, 5, 6], target 4', output: 'first=2, last=4, count=3' },
      { input: '[1, 2, 4, 4, 4, 5, 6], target 5', output: 'first=5, last=5, count=1' }
    ],
    defaultInput: '[1, 2, 4, 4, 4, 5, 6]',
    why: 'Each binary search halves the range, so O(log n); keeping the best answer found while moving left/right lands exactly on the first and last occurrence.'
  },
  'graph-representation': {
    statement: `A graph has vertices (nodes) and edges (connections). Two standard ways to store it:

**Adjacency list:** a map from each vertex to the list of its neighbours, e.g. A → [B, C]. Memory O(V + E). Best for sparse graphs and for visiting all neighbours quickly.

**Adjacency matrix:** a V × V table where cell (u, v) says whether an edge u–v exists. Memory O(V²), but checking one pair is O(1).`,
    examples: [
      { input: 'Edges: A-B, A-C, B-D, B-E, C-F, E-F', output: 'A:[B, C], B:[A, D, E], C:[A, F], D:[B], E:[B, F], F:[C, E] — 6 vertices, 6 edges' }
    ],
    defaultInput: '[["A","B"],["A","C"],["B","D"],["B","E"],["C","F"],["E","F"]]',
    why: 'Choose by shape: sparse graphs waste huge memory as a matrix, so the list wins; dense graphs or constant-time edge checks favour the matrix.'
  },
  'kadane': {
    statement: `Find the largest sum of any contiguous subarray.

**Kadane's idea:** keep two values — best sum ending at the current position, and best sum seen anywhere so far. At each step either extend the previous subarray or start fresh here: current = max(arr[i], current + arr[i]).

**Example:** [-2, 1, -3, 4, -1, 2, 1, -5, 4] → best subarray [4, -1, 2, 1] sums to 6. One pass: O(n) time, O(1) extra space. (Following the GFG Largest Sum Contiguous Subarray article.)`,
    examples: [
      { input: '[-2, 1, -3, 4, -1, 2, 1, -5, 4]', output: '6' },
      { input: '[5, 4, -1, 7, 8]', output: '23' }
    ],
    defaultInput: '[-2, 1, -3, 4, -1, 2, 1, -5, 4]',
    why: 'Any subarray ending at i either starts at i or extends the best ending at i-1, so one running value is enough — no need to try all O(n²) subarrays.'
  },
  'binary-search': {
    statement: `Search a sorted array by repeatedly halving the remaining range.

**Step:** compare the middle element with the target. If smaller, discard the left half; if bigger, discard the right half; if equal, found.

**Example:** arr = [1, 3, 5, 7, 9, 11, 13], target = 7 → mid is 7 at index 3. Time O(log n) — about 20 steps for a million elements. Input must be sorted.`,
    examples: [
      { input: '[1, 3, 5, 7, 9, 11, 13], target 7', output: 'index 3' },
      { input: '[1, 3, 5, 7, 9, 11, 13], target 10', output: '-1 (not found)' }
    ],
    defaultInput: '[[1, 3, 5, 7, 9, 11, 13], 7]',
    why: 'Each comparison discards half the candidates, so the range shrinks exponentially: log2(n) steps suffice.'
  },
  'merge-sort': {
    statement: `Sort by divide and conquer: split the array in half, sort each half, then merge the two sorted halves.

**Merge step:** walk both halves with two pointers, always taking the smaller front element into a temporary array.

**Example:** [38, 27, 43, 3, 9, 82, 10] → [3, 9, 10, 27, 38, 43, 82]. Always O(n log n) time; O(n) extra space for the merge buffer; stable.`,
    examples: [
      { input: '[38, 27, 43, 3, 9, 82, 10]', output: '[3, 9, 10, 27, 38, 43, 82]' }
    ],
    defaultInput: '[38, 27, 43, 3, 9, 82, 10]',
    why: 'Splitting takes log(n) levels, each level merges n elements once — n × log(n) total, whatever the input order.'
  },
  'quick-sort': {
    statement: `Sort by partition: pick a pivot, move all smaller elements left of it and all bigger elements right, then recursively sort both sides.

**Example:** [10, 7, 8, 9, 1, 5] → [1, 5, 7, 8, 9, 10]. Average O(n log n); worst case O(n²) when pivots are badly chosen (e.g. always the largest). Mostly in-place: O(log n) stack space.`,
    examples: [
      { input: '[10, 7, 8, 9, 1, 5]', output: '[1, 5, 7, 8, 9, 10]' }
    ],
    defaultInput: '[10, 7, 8, 9, 1, 5]',
    why: 'After partitioning, the pivot is in its final place and the two sides are independent smaller problems; balanced pivots give the n log n behaviour.'
  },
  'merge-intervals': {
    statement: `Given a list of intervals, merge all overlapping ones and return the non-overlapping result.

**Method:** sort by start time, then sweep once keeping a current interval: if the next interval overlaps it, extend its end; otherwise emit the current one and start a new one.

**Example:** [[1,3],[2,6],[8,10],[15,18]] → [[1,6],[8,10],[15,18]]. Sorting dominates: O(n log n).`,
    examples: [
      { input: '[[1,3],[2,6],[8,10],[15,18]]', output: '[[1,6],[8,10],[15,18]]' }
    ],
    defaultInput: '[[1,3],[2,6],[8,10],[15,18]]',
    why: 'After sorting by start, any interval overlapping the current merged block must come immediately next, so one left-to-right pass is enough.'
  },
  'two-pointers': {
    statement: `Place two pointers on an array and move them based on comparisons — each pointer moves in one direction, giving a single O(n) pass.

**Classic use (sorted two-sum):** left at 0, right at n−1. If arr[left]+arr[right] is too small move left right; too big move right left; equal — found.

**Example:** [2, 7, 11, 15], target 9 → 2 + 7 = 9 at indices [0, 1].`,
    examples: [
      { input: '[2, 7, 11, 15], target 9', output: '[0, 1]' }
    ],
    defaultInput: '[2, 7, 11, 15]',
    why: 'On a sorted array the sum only needs the smaller or larger partner discarded, so both pointers together cross the array once.'
  },
  'sliding-window': {
    statement: `Maintain a window (contiguous sub-array) and slide it across the input in O(n) instead of recomputing from scratch.

**Fixed window:** keep a window of size k; slide by removing the leftmost element and adding the next right one, updating the sum in O(1).

**Example:** [2, 1, 5, 1, 3, 2], k = 3 → windows 8, 7, 9, 6 → maximum sum 9.`,
    examples: [
      { input: '[2, 1, 5, 1, 3, 2], k=3', output: '9' }
    ],
    defaultInput: '[2, 1, 5, 1, 3, 2]',
    why: 'Consecutive windows share k−1 elements; adding one and removing one updates the answer in constant time, so the whole scan is O(n).'
  },
  'list-reverse': {
    statement: `Reverse a singly linked list in place, one node at a time.

**Method:** keep prev, current, next. At each node: save next, point current back to prev, then advance both. When current becomes null, prev is the new head.

**Example:** 1 → 2 → 3 → 4 → 5 becomes 5 → 4 → 3 → 2 → 1. Time O(n), extra space O(1).`,
    examples: [
      { input: '1 → 2 → 3 → 4 → 5', output: '5 → 4 → 3 → 2 → 1' }
    ],
    defaultInput: '[1, 2, 3, 4, 5]',
    why: 'Rewiring each node once flips every link; saving the next node before rewiring means nothing is lost.'
  },
  'list-middle': {
    statement: `Find the middle node of a linked list in one pass with slow and fast pointers.

**Method:** slow moves 1 step, fast moves 2 steps. When fast reaches the end, slow is exactly at the middle.

**Example:** 1 → 2 → 3 → 4 → 5 → middle is 3. Time O(n), extra space O(1).`,
    examples: [
      { input: '1 → 2 → 3 → 4 → 5', output: '3' },
      { input: '1 → 2 → 3 → 4', output: '3 (second middle)' }
    ],
    defaultInput: '[1, 2, 3, 4, 5]',
    why: 'Fast covers twice the distance per step, so in the time fast finishes the list, slow has covered exactly half.'
  },
  'cycle-detection': {
    statement: `Detect a cycle (loop) in a linked list with Floyd's tortoise-and-hare algorithm.

**Method:** slow moves 1 step, fast moves 2 steps. If there is a cycle, fast eventually laps slow and they meet. If fast reaches null, there is no cycle.

**Example here:** 1 → 2 → 3 → 4 → 5 → back to 3. The pointers meet → cycle exists. Time O(n), extra space O(1).`,
    examples: [
      { input: '1 → 2 → 3 → 4 → 5 → 3 (cycle)', output: 'Cycle detected' }
    ],
    defaultInput: '[1, 2, 3, 4, 5]',
    why: 'Inside a cycle fast gains one step per iteration on slow, so it must catch up within one loop — and it can never meet if the list ends.'
  },
  'binary-tree-traversals': {
    statement: `DFS tree traversals visit nodes in a fixed order using recursion:

**Preorder:** Node, Left, Right. **Inorder:** Left, Node, Right. **Postorder:** Left, Right, Node.

**Example tree** (array form [1, 2, 3, 4, 5, null, 6, null, null, 7]): preorder = 1, 2, 4, 5, 7, 3, 6; inorder = 4, 2, 7, 5, 1, 3, 6. Every traversal is O(n).`,
    examples: [
      { input: '[1, 2, 3, 4, 5, null, 6, null, null, 7]', output: 'Preorder: 1, 2, 4, 5, 7, 3, 6' }
    ],
    defaultInput: '[1, 2, 3, 4, 5, null, 6, null, null, 7]',
    why: 'Recursion visits each node once and processes it at its fixed point in the walk, giving O(n) time and O(h) call-stack space for height h.'
  },
  'level-order': {
    statement: `Level-order (BFS) traversal visits a tree level by level, left to right, using a queue.

**Method:** enqueue the root; repeatedly dequeue a node, output it, and enqueue its children.

**Example:** [1, 2, 3, 4, 5, null, 6, null, null, 7] → 1, 2, 3, 4, 5, 6, 7. Time O(n); queue space O(w) for the widest level.`,
    examples: [
      { input: '[1, 2, 3, 4, 5, null, 6, null, null, 7]', output: '1, 2, 3, 4, 5, 6, 7' }
    ],
    defaultInput: '[1, 2, 3, 4, 5, null, 6, null, null, 7]',
    why: 'A FIFO queue guarantees parents are processed before their children and earlier levels finish before deeper ones start.'
  },
  'min-heap': {
    statement: `A min-heap is a complete binary tree stored in an array where every parent is ≤ its children — so the minimum is always at the root (index 0).

**Operations:** insert appends at the end then sifts up O(log n); extract-min removes the root, moves the last element up, then sifts down O(log n). Peek-min is O(1).`,
    examples: [
      { input: '[5, 2, 9, 1, 5, 6]', output: 'Minimum (root) = 1; insert/extract-min each O(log n)' }
    ],
    defaultInput: '[5, 2, 9, 1, 5, 6]',
    why: 'The heap property only constrains parent vs children, which is exactly enough to guarantee the global min sits at the root while updates stay logarithmic.'
  },
  'max-heap': {
    statement: `A max-heap mirrors the min-heap: every parent is ≥ its children, so the maximum is always at the root.

**Operations:** insert sifts up O(log n); extract-max removes the root and sifts down O(log n); peek-max O(1). Java's PriorityQueue is a min-heap by default; use a reverse comparator for max.`,
    examples: [
      { input: '[5, 2, 9, 1, 5, 6]', output: 'Maximum (root) = 9; insert/extract-max each O(log n)' }
    ],
    defaultInput: '[5, 2, 9, 1, 5, 6]',
    why: 'Same parent–child invariant with the comparison flipped: the largest element bubbles to the root and stays peekable in O(1).'
  },
  'heap-operations': {
    statement: `Visualize the core heap operations on an array-backed binary heap:

**Sift-up** (on insert) swaps a node with its parent while it outranks it. **Sift-down** (on extract) swaps it with its stronger child until the property holds again. **Build-heap** sifts down from the last parent upwards in O(n).`,
    examples: [
      { input: '[5, 2, 9, 1, 5, 6]', output: 'Insert/extract walk the tree height: O(log n) swaps each' }
    ],
    defaultInput: '[5, 2, 9, 1, 5, 6]',
    why: 'A complete tree of n nodes has height about log2(n), and each swap moves one level — so every operation is O(log n).'
  },
  'merge-sorted-lists-heap': {
    statement: `Merge k sorted lists using a min-heap of size k.

**Method:** push the first element of every list into the heap. Repeatedly pop the minimum (append to the answer), then push the next element from that same list.

**Example:** [[1,4,5],[1,3,4],[2,6]] → [1, 1, 2, 3, 4, 4, 5, 6]. Time O(N log k) for N total elements.`,
    examples: [
      { input: '[[1,4,5],[1,3,4],[2,6]]', output: '[1, 1, 2, 3, 4, 4, 5, 6]' }
    ],
    defaultInput: '[[1,4,5],[1,3,4],[2,6]]',
    why: 'The global next-smallest element is always among the k list heads, and the heap finds it in O(log k) instead of scanning all k heads each time.'
  },
  'bfs': {
    statement: `Breadth-First Search explores a graph level by level using a queue: start node first, then all its unvisited neighbours, then their neighbours, and so on.

**Example:** edges A-B, A-C, B-D, B-E, C-F, E-F from A → visit order A, B, C, D, E, F. BFS also gives shortest distances (in edges) from the start in an unweighted graph. Time O(V + E).`,
    examples: [
      { input: 'A-B, A-C, B-D, B-E, C-F, E-F, start A', output: 'A, B, C, D, E, F' }
    ],
    defaultInput: '{"edges":[["A","B"],["A","C"],["B","D"],["B","E"],["C","F"],["E","F"]],"start":"A"}',
    why: 'Queue FIFO order processes nodes in increasing distance from the start, so the first time a node is reached is via a shortest path.'
  }
};

// Tutor explanations for topics whose problem statement was too short/heavy.
// Structure per topic: why we need it, what it does in simple words, when you will use it.
const TUTOR_NOTES = {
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

// Ultra-simple explanations for COMPLEX topics (basic language first, details below).
// Rendered as the first box in the Problem panel: read this before anything else.
const SIMPLE_NOTES = {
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

// ========================================
// Initialization
// ========================================

async function init() {
  // Initialize DOM elements after DOM is ready
  els = {
    topicTitle: $('#topicTitle'),
    unitBadge: $('#unitBadge'),
    priorityBadge: $('#priorityBadge'),
    problemBody: $('#problemBody'),
    stageCanvas: $('#stageCanvas'),
    messageBody: $('#messageBody'),
    variablesBody: $('#variablesBody'),
    outputBody: $('#outputBody'),
    stepsBody: $('#stepsBody'),
    codeContent: $('#codeContent'),
    codeEditor: $('#codeEditor'),
    languageSelect: $('#languageSelect'),
    timeComplexity: $('#timeComplexity'),
    spaceComplexity: $('#spaceComplexity'),
    algoProperties: $('#algoProperties'),
    varCount: $('#varCount'),
    currentStep: $('#currentStep'),
    totalSteps: $('#totalSteps'),
    progressFill: $('#progressFill'),
    progressContainer: $('#progressContainer'),
    speedSlider: $('#speedSlider'),
    speedValue: $('#speedValue'),
    btnFirst: $('#btnFirst'),
    btnPrev: $('#btnPrev'),
    btnPlayPause: $('#btnPlayPause'),
    btnNext: $('#btnNext'),
    btnLast: $('#btnLast'),
    btnReset: $('#btnReset'),
    playIcon: $('#playIcon'),
    pauseIcon: $('#pauseIcon'),
    clearOutput: $('#clearOutput'),
    resetView: $('#resetView'),
    approachTitle: $('#approachTitle'),
    approachDesc: $('#approachDesc'),
    approachMeta: $('#approachMeta'),
    stageTracker: $('#stageTracker'),
    calcBar: $('#calcBar'),
    stepLogicBody: $('#stepLogicBody'),
    finalMessage: $('#finalMessage'),
    whyBody: $('#whyBody'),
    phaseChip: $('#phaseChip'),
    playLabel: $('#playLabel'),
    copyCodeBtn: $('#copyCodeBtn'),
    complexityExplain: $('#complexityExplain'),
    codePanel: $('#codePanel'),
    codeResizeGrip: $('#codeResizeGrip')
  };
  
  const topicSlug = getUrlParam('topic') || 'bubble-sort';
  await loadTopic(topicSlug);
  setupEventListeners();
  setupKeyboardShortcuts();
}

function getUrlParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

// ========================================
// Topic Loading
// ========================================

async function loadTopic(slug) {
  const topic = await getTopic(slug);
  if (!topic) {
    showError(`Topic "${slug}" not found`);
    return;
  }

  currentTopic = topic;
  window.history.replaceState({}, '', `?topic=${slug}`);
  els.topicTitle.textContent = topic.title;
  els.unitBadge.textContent = `Unit ${topic.unitId}: ${topic.unitTitle}`;
  const priority = topic.priority || 'UNKNOWN';
  els.priorityBadge.textContent = priority;
  els.priorityBadge.className = `priority-badge priority-${priority.toLowerCase()}`;
  document.title = `${topic.title} - DSA Learning`;

  loadProblemContent(topic.slug);
  loadAlgorithm(topic.slug);
  updateTopicProgress(slug, { status: 'viewed' });
}

function loadProblemContent(slug) {
  const fallbackInput = currentTopic?.defaultInput !== undefined
    ? (typeof currentTopic.defaultInput === 'string' ? currentTopic.defaultInput : JSON.stringify(currentTopic.defaultInput))
    : '';
  const humanInput = (() => {
    const v = currentTopic?.defaultInput;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      if (Array.isArray(v.edges)) return `edges: ${v.edges.map((e) => Array.isArray(e) ? e.join('-') : String(e)).join(', ')}${v.start ? `, start=${v.start}` : ''}`;
      if (Array.isArray(v.array) && typeof v.k === 'number') return `array=[${v.array.join(', ')}], k=${v.k}`;
      if (Array.isArray(v.array)) return `array=[${v.array.join(', ')}]`;
    }
    return fallbackInput;
  })();
  const problem = DEFAULT_PROBLEMS[slug] || {
    statement: `${currentTopic?.title || slug} — ${currentTopic?.description || ''}\n\nWork through the visualization step by step: the highlighted code line, boxes/pointers, live calculation, variables and output all update together on every step.`,
    examples: fallbackInput ? [{ input: humanInput, output: 'see Output panel', runInput: fallbackInput }] : [],
    defaultInput: fallbackInput
  };

  const stmtHtml = escapeHtml((problem.statement || '').replace(/\*\*/g, '')).replace(/\n/g, '<br>');
  let html = `<div class="problem-statement">${stmtHtml}</div>`;
  const gfgUrl = GFG_SOURCE[slug];
  if (gfgUrl) html += `<div class="gfg-source">Reference: <a href="${escapeHtml(gfgUrl)}" target="_blank" rel="noopener noreferrer">GeeksforGeeks</a> — aligned with the GFG article, explained here in short own words.</div>`;
  const simple = SIMPLE_NOTES[slug];
  if (simple) {
    html += `<div class="simple-box"><div class="tutor-head">🟢 In Very Simple Words — read this first</div>`
      + `<p><b>Big idea:</b> ${escapeHtml(simple.idea)}</p>`
      + `<p><b>Think of it like:</b> ${escapeHtml(simple.like)}</p></div>`;
  }
  const tutor = TUTOR_NOTES[slug];
  if (tutor) {
    html += `<div class="tutor-box"><div class="tutor-head">🧑‍🏫 Tutor Explanation — why you are learning this topic</div>`
      + `<p><b>Why we need it:</b> ${escapeHtml(tutor.why)}</p>`
      + `<p><b>What it actually does:</b> ${escapeHtml(tutor.what)}</p>`
      + `<p><b>When you will use it:</b> ${escapeHtml(tutor.when)}</p></div>`;
  }

  if (problem.examples.length > 0) {
    html += '<div class="examples-section"><h3>Examples</h3>';
    problem.examples.forEach((ex, i) => {
      html += `<div class="example-card"><span class="example-header">Example ${i + 1}</span> <span class="example-input"><span class="example-label">Input:</span><span class="example-value">${escapeHtml(ex.input)}</span></span> <span class="example-output"><span class="example-label">Output:</span><span class="example-value">${escapeHtml(ex.output)}</span></span></div>`;
    });
    html += '</div>';
  }

  // Try Examples chips (like the reference site) + Custom input + Run — always shown
  if (problem.examples.length > 0) {
    html += '<div class="examples-section"><h3 style="font-size:0.8rem;">Try Examples — click to run</h3><div class="try-chips">';
    problem.examples.forEach((ex, i) => {
      html += `<button type="button" class="try-chip${i === 0 ? ' active' : ''}" data-input="${escapeHtml(ex.runInput || ex.input)}">${escapeHtml(ex.input)} → <span class="ex-out">${escapeHtml(ex.output)}</span></button>`;
    });
    html += '</div></div>';
  }
  html += `
      <div class="custom-input" style="margin-top:8px;padding-top:8px;">
        <div style="display:flex;gap:10px;align-items:flex-end;flex-wrap:wrap;">
          <div class="input-group" style="flex:1;min-width:220px;">
            <label for="customInput">Custom</label>
            <textarea id="customInput" placeholder="${escapeHtml(problem.defaultInput || 'e.g. [5, 2, 9, 1, 5, 6]')}" rows="1" style="min-height:38px;">${escapeHtml(problem.defaultInput || '')}</textarea>
          </div>
          <button class="btn btn-primary" id="runCustom">▶ Run</button>
        </div>
      </div>
    `;

  els.problemBody.innerHTML = html;

  const runBtn = $('#runCustom');
  if (runBtn) {
    runBtn.addEventListener('click', () => {
      const input = $('#customInput').value;
      runAlgorithmWithInput(input);
    });
  }
  $$('.try-chip', els.problemBody).forEach((chip) => {
    chip.addEventListener('click', () => {
      $$('.try-chip', els.problemBody).forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      const input = chip.dataset.input || '';
      const ta = $('#customInput');
      if (ta) ta.value = input;
      runAlgorithmWithInput(input);
    });
  });
}

async function loadAlgorithm(slug) {
  const algorithm = await getOrLoadAlgorithm(slug);

  if (algorithm && algorithm.generate) {
    // Get defaultInput: syllabus topic first, then this topic's problem definition, then a generic array
    const syllabus = await getSyllabus();
    const topic = syllabus.getTopic(slug);
    const problemEntry = DEFAULT_PROBLEMS[slug] || {};
    let defaultInput = topic?.defaultInput;
    if (defaultInput === undefined || defaultInput === '') {
      defaultInput = problemEntry.defaultInput ? parseInput(problemEntry.defaultInput) : [5, 2, 9, 1, 5, 6];
    }

    player = new AnimationPlayer({
      onStepChange: onStepChange,
      onPlay: () => updatePlayPauseButton(true),
      onPause: () => updatePlayPauseButton(false),
      onComplete: () => updatePlayPauseButton(false),
      onReset: () => updatePlayPauseButton(false)
    });

    // Convert object defaultInput with array/k to [array, k] format for algorithms that expect it
    let algorithmInput = defaultInput;
    if (defaultInput && typeof defaultInput === 'object' && !Array.isArray(defaultInput) && defaultInput.array && typeof defaultInput.k === 'number') {
      algorithmInput = [defaultInput.array, defaultInput.k];
    }
    // Slug-specific modes (generators only see input, not the slug)
    if (slug === 'kth-largest' && Array.isArray(defaultInput) && defaultInput.length === 2 && Array.isArray(defaultInput[0])) {
      algorithmInput = { array: defaultInput[0], k: defaultInput[1], mode: 'kthLargest' };
    } else if (slug === 'max-heap') {
      algorithmInput = { array: Array.isArray(defaultInput) ? defaultInput : [5, 2, 9, 1, 5, 6], mode: 'maxHeap' };
    } else if (slug === 'level-order') {
      algorithmInput = { array: Array.isArray(defaultInput) ? defaultInput : [1, 2, 3, 4, 5, null, 6, null, null, 7], mode: 'levelorder' };
    } else if (slug === 'hash-map-basics') {
      algorithmInput = { mode: 'basic' };
    } else if (slug === 'frequency-table') {
      algorithmInput = { mode: 'frequency', array: Array.isArray(defaultInput) ? defaultInput : [1, 2, 2, 3, 3, 3] };
    } else if (slug === 'two-sum') {
      if (Array.isArray(defaultInput) && defaultInput.length === 2 && Array.isArray(defaultInput[0])) {
        algorithmInput = { mode: 'twoSum', array: defaultInput[0], target: defaultInput[1] };
      } else {
        algorithmInput = { mode: 'twoSum', array: Array.isArray(defaultInput) ? defaultInput : [2, 7, 11, 15], target: 9 };
      }
    } else if (slug === 'group-anagrams') {
      algorithmInput = { mode: 'groupAnagrams', strings: Array.isArray(defaultInput) ? defaultInput : ['eat', 'tea', 'tan', 'ate', 'nat', 'bat'] };
    } else if (slug === 'frequency-count') {
      algorithmInput = { mode: 'frequency', array: Array.isArray(defaultInput) ? defaultInput : [1, 2, 2, 3, 3, 3, 2] };
    } else if (slug === 'first-last-occurrence') {
      const flArr = (defaultInput && Array.isArray(defaultInput.array)) ? defaultInput.array : (Array.isArray(defaultInput) ? defaultInput : [1, 2, 4, 4, 4, 5, 6]);
      const flTarget = (defaultInput && typeof defaultInput.target === 'number') ? defaultInput.target : 4;
      algorithmInput = { array: flArr, target: flTarget, mode: 'firstLast' };
    } else if (slug === 'graph-representation') {
      algorithmInput = { edges: [['A', 'B'], ['A', 'C'], ['B', 'D'], ['B', 'E'], ['C', 'F'], ['E', 'F']], start: 'A', mode: 'representation' };
    } else if (slug === 'matrix-traversal') {
      algorithmInput = (Array.isArray(defaultInput) && Array.isArray(defaultInput[0])) ? defaultInput : [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
    } else if (slug === 'list-reverse' || slug === 'list-middle' || slug === 'cycle-detection') {
      const listMode = slug === 'list-reverse' ? 'reverse' : slug === 'list-middle' ? 'middle' : 'cycle';
      algorithmInput = { array: Array.isArray(defaultInput) ? defaultInput : [1, 2, 3, 4, 5], mode: listMode };
    } else if (slug === 'merge-sorted-lists') {
      const m1 = (Array.isArray(defaultInput) && Array.isArray(defaultInput[0])) ? defaultInput[0] : (Array.isArray(defaultInput) ? defaultInput : [1, 3, 5]);
      const m2 = (Array.isArray(defaultInput) && Array.isArray(defaultInput[1])) ? defaultInput[1] : [2, 4, 6];
      algorithmInput = { array: m1, array2: m2, mode: 'merge' };
    } else if (slug === 'merge-intervals' || slug === 'interval-scheduling') {
      const ivs = (defaultInput && Array.isArray(defaultInput.intervals)) ? defaultInput.intervals
        : (Array.isArray(defaultInput) && Array.isArray(defaultInput[0]) ? defaultInput : [[1, 3], [2, 6], [8, 10], [15, 18]]);
      algorithmInput = { intervals: ivs, mode: slug === 'merge-intervals' ? 'merge' : 'schedule' };
    }
    // Render code/complexity first so the initial step's line highlight lands on real lines
    updateCodePanel(slug);
    updateComplexityPanel(slug);
    player.loadSteps(algorithm.generate, algorithmInput);
    // Collect every variable name used across all steps (for the Variables panel from step 1)
    allVarNames = [];
    (player.steps || []).forEach((s) => {
      Object.keys(s.variables || {}).forEach((k) => {
        if (!k.startsWith('sorted[') && k !== 'earlyExit' && k !== 'swapped' && !allVarNames.includes(k)) allVarNames.push(k);
      });
    });
    renderApproachAndWhy(slug);
    // Re-render first step so variable placeholders (—) appear even if step 0 sets few vars
    if (player.steps && player.steps.length) onStepChange(player.getState());
    renderStepsList();
  } else {
    showPlaceholder(`Algorithm visualization for "${slug}" coming soon`);
  }
}

function parseInput(input) {
  // If already an object/array, return as-is
  if (input !== null && typeof input === 'object') return input;
  if (typeof input !== 'string') return input;
  
  try {
    return JSON.parse(input);
  } catch {
    try {
      const wrapped = JSON.parse(`[${input}]`);
      if (Array.isArray(wrapped)) return wrapped;
    } catch {}
    return input.split(',').map(s => s.trim()).filter(s => s).map(s => {
      if (/^-?\d+$/.test(s)) return parseInt(s);
      if (/^-?\d+\.\d+$/.test(s)) return parseFloat(s);
      return s.replace(/^["']|["']$/g, '');
    });
  }
}

// Generators only see the input, not the topic slug, so custom runs need the
// same slug-specific mode wrapping as the default load (otherwise e.g. a plain
// array for Frequency Counting would be misread as a Two Sum input).
function wrapCustomInput(slug, input) {
  if (slug === 'frequency-count') return { mode: 'frequency', array: Array.isArray(input) ? input : [1, 2, 2, 3, 3, 3, 2] };
  if (slug === 'frequency-table') return { mode: 'frequency', array: Array.isArray(input) ? input : [1, 2, 2, 3, 3, 3] };
  if (slug === 'hash-map-basics') return { mode: 'basic' };
  if (slug === 'first-last-occurrence') {
    if (input && Array.isArray(input.array)) return { array: input.array, target: typeof input.target === 'number' ? input.target : 4, mode: 'firstLast' };
    return { array: Array.isArray(input) ? input : [1, 2, 4, 4, 4, 5, 6], target: 4, mode: 'firstLast' };
  }
  if (slug === 'graph-representation') {
    if (Array.isArray(input) && Array.isArray(input[0])) return { edges: input, start: (input[0] && input[0][0]) || 'A', mode: 'representation' };
    if (input && Array.isArray(input.edges)) return { edges: input.edges, start: input.start || 'A', mode: 'representation' };
    return { edges: [['A', 'B'], ['A', 'C'], ['B', 'D'], ['B', 'E'], ['C', 'F'], ['E', 'F']], start: 'A', mode: 'representation' };
  }
  if (slug === 'matrix-traversal' && !(Array.isArray(input) && Array.isArray(input[0]))) return [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
  if (slug === 'list-reverse' || slug === 'list-middle' || slug === 'cycle-detection') {
    const listMode = slug === 'list-reverse' ? 'reverse' : slug === 'list-middle' ? 'middle' : 'cycle';
    return { array: Array.isArray(input) ? input : [1, 2, 3, 4, 5], mode: listMode };
  }
  if (slug === 'merge-sorted-lists') {
    const m1 = (Array.isArray(input) && Array.isArray(input[0])) ? input[0] : (Array.isArray(input) ? input : [1, 3, 5]);
    const m2 = (Array.isArray(input) && Array.isArray(input[1])) ? input[1] : [2, 4, 6];
    return { array: m1, array2: m2, mode: 'merge' };
  }
  if (slug === 'merge-intervals' || slug === 'interval-scheduling') {
    const ivs = (input && Array.isArray(input.intervals)) ? input.intervals
      : (Array.isArray(input) && Array.isArray(input[0]) ? input : [[1, 3], [2, 6], [8, 10], [15, 18]]);
    return { intervals: ivs, mode: slug === 'merge-intervals' ? 'merge' : 'schedule' };
  }
  return input;
}

async function runAlgorithmWithInput(inputStr) {
  if (!player) return;
  try {
    const input = parseInput(inputStr);
    const algorithm = await getOrLoadAlgorithm(currentTopic.slug);
    if (algorithm && algorithm.generate) {
      player.loadSteps(algorithm.generate, wrapCustomInput(currentTopic.slug, input));
      // Refresh variable-name union for the new run, then re-render step 1
      allVarNames = [];
      (player.steps || []).forEach((s) => {
        Object.keys(s.variables || {}).forEach((k) => {
          if (!k.startsWith('sorted[') && k !== 'earlyExit' && k !== 'swapped' && !allVarNames.includes(k)) allVarNames.push(k);
        });
      });
      if (player.steps && player.steps.length) onStepChange(player.getState());
      renderStepsList();
    }
  } catch (err) {
    renderOutput(`Could not run that input: ${err.message}\nTry the example input from Try Examples.`, [], {});
    if (els.messageBody) els.messageBody.innerHTML = `<div class="message-item"><div class="message-icon warning">!</div><div class="message-content"><div class="message-main">That input did not fit this topic</div><div class="message-detail">${escapeHtml(err.message)}</div></div></div>`;
  }
}

// ========================================
// Step Change Handler
// ========================================

function getProblemEntry(slug) { return DEFAULT_PROBLEMS[slug] || {}; }

function renderApproachAndWhy(slug) {
  const entry = getProblemEntry(slug);
  const topic = currentTopic || {};
  if (els.approachTitle) els.approachTitle.textContent = entry.approachTitle || topic.title || 'Approach';
  if (els.approachDesc) {
    const desc = entry.approachDesc || (entry.statement ? entry.statement.replace(/\*\*/g, '').split('\n')[0] : (topic.description || ''));
    els.approachDesc.textContent = desc ? ' — ' + desc : '';
  }
  if (els.approachMeta) {
    const t = els.timeComplexity ? els.timeComplexity.textContent : '';
    const s = els.spaceComplexity ? els.spaceComplexity.textContent : '';
    els.approachMeta.textContent = (t && t !== '—') ? `${t} time, ${s} space.` : '';
  }
  if (els.whyBody) {
    if (entry.why) {
      els.whyBody.innerHTML = entry.why.includes('<') ? entry.why : `<p><b class="why-q">Why it works:</b> ${escapeHtml(entry.why)}</p>`;
    } else if (TUTOR_NOTES[slug]) {
      els.whyBody.innerHTML = `<p><b class="why-q">Why it works (tutor):</b> ${escapeHtml(TUTOR_NOTES[slug].what)}</p><p>${escapeHtml(TUTOR_NOTES[slug].why)}</p>`;
    } else {
      const stmt = (entry.statement || topic.description || '').replace(/\*\*/g, '');
      const firstParas = stmt.split('\n\n').filter(Boolean).slice(0, 2).join(' ');
      els.whyBody.innerHTML = `<p><b class="why-q">Why it works:</b> ${escapeHtml(firstParas)}</p><p>Watch each step: the code line, boxes/pointers, live calculation, variables and output highlight together.</p>`;
    }
  }
}

function topicStages(slug) {
  const entry = getProblemEntry(slug);
  if (Array.isArray(entry.stages) && entry.stages.length) return entry.stages;
  return ['Start', 'Process', 'Done'];
}

function currentStageIndex(step, idx, total, stages) {
  if (!stages || !stages.length) return 0;
  if (total <= 1 || idx >= total - 1) return stages.length - 1;
  const st = step.metadata?.stage;
  if (typeof st === 'number') return Math.max(0, Math.min(stages.length - 1, st));
  if (typeof st === 'string') { const i = stages.findIndex((s) => s.toLowerCase() === String(st).toLowerCase()); if (i >= 0) return i; }
  if (stages.length === 4 && stages[0] === 'Initialize') {
    const msg = (step.message || '').toLowerCase();
    const hl = step.highlights || [];
    if (/complete|sorted/.test(msg) && idx >= total - 3) return 3;
    if (hl.includes('swap') || hl.includes('swapping') || /swap/.test(msg)) return 2;
    if (hl.includes('comparison') || step.messageType === 'comparison' || /compar/.test(msg)) return 1;
    return 0;
  }
  if (stages.length === 3) return idx === 0 ? 0 : 1;
  return Math.min(stages.length - 2, Math.floor((idx / Math.max(1, total - 1)) * (stages.length - 1)));
}

function renderStages(step, currentStep, totalSteps) {
  if (!els.stageTracker || !currentTopic) return;
  const stages = topicStages(currentTopic.slug);
  const cur = currentStageIndex(step, currentStep, totalSteps, stages);
  els.stageTracker.innerHTML = stages.map((s, i) => {
    const cls = i === cur ? 'stage-chip active' : (i < cur ? 'stage-chip done' : 'stage-chip');
    const icon = i < cur ? '✓' : (i + 1);
    return `${i ? '<span class="stage-sep">›</span>' : ''}<span class="${cls}">${icon} ${escapeHtml(s)}</span>`;
  }).join('');
  if (els.phaseChip) els.phaseChip.textContent = 'Stage: ' + (stages[cur] || '—');
}

function renderCalc(step) {
  if (!els.calcBar) return;
  const ptrs = Object.entries(step.pointers || {});
  const arr = step.data?.array;
  const chips = [];
  ptrs.forEach(([name, p], i) => {
    const idx = (p && typeof p === 'object') ? p.index : null;
    const val = (idx != null && Array.isArray(arr)) ? arr[idx] : (step.variables?.[name] ?? idx ?? p);
    if (val === undefined || (val && typeof val === 'object' && !Array.isArray(val))) return;
    const label = (p && p.label) || name;
    const chipLabel = Array.isArray(arr) ? `arr[${label}]` : label;
    chips.push(`<span class="calc-chip" style="--chip:${getPointerColor(i)}"><small>${escapeHtml(chipLabel)}</small><b>${escapeHtml(formatValue(val))}</b></span>`);
  });
  if (chips.length) {
    const hl = step.highlights || [];
    const sep = (hl.includes('swap') || hl.includes('swapping')) ? '⇄' : (hl.includes('comparison') ? '?' : '→');
    let html = chips.join(`<span class="calc-op">${sep}</span>`);
    const resKey = ['sum', 'result', 'answer', 'maxSoFar', 'windowSum', 'total'].find((k) => step.variables?.[k] !== undefined && !ptrs.some(([n]) => n === k));
    if (resKey) html += `<span class="calc-op">=</span><span class="calc-chip" style="--chip:var(--success)"><small>${escapeHtml(resKey)}</small><b>${escapeHtml(formatValue(step.variables[resKey]))}</b></span>`;
    els.calcBar.innerHTML = html;
    return;
  }
  const changed = (step.varHighlight || []).filter((k) => step.variables?.[k] !== undefined);
  if (changed.length) {
    els.calcBar.innerHTML = changed.slice(0, 4).map((k) => `<span class="calc-chip" style="--chip:var(--primary)"><small>${escapeHtml(k)}</small><b>${escapeHtml(formatValue(step.variables[k]))}</b></span>`).join('<span class="calc-op">·</span>');
    return;
  }
  els.calcBar.innerHTML = `<span class="calc-note">${escapeHtml(step.line ? `Line ${step.line} — ` : '')}${escapeHtml((step.message || '').slice(0, 110))}</span>`;
}

function renderStepLogic(step) {
  if (!els.stepLogicBody) return;
  const head = step.messageType ? step.messageType.charAt(0).toUpperCase() + step.messageType.slice(1) : 'Step';
  const why = step.description || step.message || '—';
  els.stepLogicBody.innerHTML = `<div class="step-logic-body"><h4>${escapeHtml(head)}${step.line ? ` · line ${step.line}` : ''} — ${escapeHtml((step.message || '').slice(0, 90))}</h4><p>${escapeHtml(why)}</p></div>`;
}

function renderFinal(step, currentStep, totalSteps) {
  if (!els.finalMessage || !currentTopic) return;
  const title = currentTopic.title || 'this topic';
  if (totalSteps > 0 && currentStep >= totalSteps - 1) {
    els.finalMessage.innerHTML = `<b>🎉 Done!</b> ${escapeHtml(step.message || 'Complete')}`;
  } else if (currentStep === 0) {
    const inp = step.data?.array ? `Input: [${step.data.array.join(', ')}]` : (step.message || '');
    els.finalMessage.innerHTML = `<b>👋 Welcome to ${escapeHtml(title)}!</b> &nbsp;Step 1 / ${totalSteps} &nbsp;·&nbsp; ${escapeHtml(inp)}`;
  } else {
    els.finalMessage.innerHTML = `<b>Step ${currentStep + 1} / ${totalSteps}</b> &nbsp;·&nbsp; ${escapeHtml(step.message || '')}`;
  }
}

function onStepChange(state) {
  const { step, currentStep, totalSteps, progress, canGoPrev, canGoNext, isAtStart, isAtEnd } = state;
  els.currentStep.textContent = currentStep + 1;
  els.totalSteps.textContent = totalSteps;
  els.progressFill.style.width = `${progress * 100}%`;
  els.btnFirst.disabled = isAtStart;
  els.btnPrev.disabled = isAtStart;
  els.btnNext.disabled = isAtEnd;
  els.btnLast.disabled = isAtEnd;

  if (!step) {
    renderPlaceholderState();
    return;
  }

  // Enhanced synchronized highlighting - all panels update together
  renderVisualization(step);
  renderMessage(step);
  renderVariables(step.variables, step.varHighlight);
  // Output: full preview on open (not yet interacted), then builds up line-by-line
  // as steps play, staying readable when paused/finished.
  if (!state.interacted) {
    renderOutput(state.fullOutput || step._accOutput || step.output, [], step.variables, { preview: true });
  } else {
    renderOutput(step._accOutput !== undefined ? step._accOutput : step.output,
      step._accHighlight && step._accHighlight.length ? step._accHighlight : step.outputHighlight,
      step.variables);
  }
  renderStages(step, currentStep, totalSteps);
  renderCalc(step);
  renderStepLogic(step);
  renderFinal(step, currentStep, totalSteps);
  highlightCurrentStep(currentStep);
  highlightCodeLine(codeLinesForStep(step));
  renderStepListHighlight(step.stepHighlight);
  announceStep(step);
}

function renderPlaceholderState() {
  els.messageBody.innerHTML = `
    <div class="stage-placeholder" style="min-height: 150px;">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>
      <p>Press Play or Next to start</p>
    </div>
  `;
  els.variablesBody.innerHTML = `
    <div class="stage-placeholder" style="min-height: 150px;">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 9h6v6H9z"/></svg>
      <p>Variables appear here during execution</p>
    </div>
  `;
  els.outputBody.innerHTML = `
    <div class="stage-placeholder">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 17H20"/><path d="M12 11v6"/><path d="M12 17h.01"/></svg>
      <p>Program output appears here</p>
    </div>
  `;
  els.varCount.textContent = '0';
}

// ========================================
// Visualization Rendering
// ========================================

function renderVisualization(step) {
  const { data, pointers, highlights, vizHighlight } = step;

  // Non-array visualizations (tree / graph / list / grid / heap) — visible + highlighted from step 1
  if (data && (data.tree || data.heap)) { renderLevelBoxes(data.tree || data.heap, step); return; }
  if (data && data.graph) { renderGraphBoxes(data.graph, step); return; }
  if (data && data.nodes) { renderListBoxes(data.nodes, step); return; }
  if (data && data.grid) { renderGridBoxes(data.grid, step); return; }

  if (!data || !data.array) {
    // DP/table-style steps: show the dp/result array as boxes when available
    const cand = data?.dp || data?.result || step.variables?.dp || step.variables?.tails || step.variables?.result;
    if (Array.isArray(cand) && cand.length) { renderLevelBoxes(cand.slice(0, 24), step); return; }
    // Generic state boxes from variables, so the stage is never empty when a step has state
    const entries = Object.entries(step.variables || {}).filter(([k]) => !k.startsWith('sorted['));
    if (entries.length) {
      let h = '<div class="array-container" style="gap:10px;">';
      entries.slice(0, 8).forEach(([k, v]) => {
        const isChanged = (step.varHighlight || []).includes(k);
        if (Array.isArray(v)) {
          h += `<div style="display:flex;gap:10px;align-items:center;"><span style="font-family:var(--font-mono);font-size:.75rem;color:var(--text-muted);min-width:96px;text-align:right;">${escapeHtml(k)}</span><div class="array-row">${v.slice(0, 14).map((x, i) => _cellHtml(x, i, isChanged ? 'highlighted' : '', '')).join('')}</div></div>`;
        } else {
          h += `<div style="font-family:var(--font-mono);font-size:.92rem;"><span style="color:var(--text-muted)">${escapeHtml(k)}</span> = <b style="color:${isChanged ? 'var(--primary)' : 'var(--text)'}">${escapeHtml(formatValue(v))}</b></div>`;
        }
      });
      h += '</div>';
      els.stageCanvas.innerHTML = h;
      return;
    }
    els.stageCanvas.innerHTML = '<div class="stage-placeholder"><p>' + escapeHtml(step.message || 'No visualization data for this step') + '</p></div>';
    return;
  }

  const array = data.array;
  const sortedIndices = new Set();
  Object.keys(step.variables).forEach(key => {
    if (key.startsWith('sorted[') && step.variables[key] === true) {
      const idx = parseInt(key.match(/\d+/)?.[0] ?? '-1');
      if (idx >= 0) sortedIndices.add(idx);
    }
  });

  // Use enhanced vizHighlight if available, fallback to legacy highlights
  const viz = vizHighlight || {
    indices: [],
    pointers: [],
    sorted: [],
    comparing: highlights.includes('comparison') ? [] : [],
    swapping: highlights.includes('swap') ? [] : [],
    current: highlights.includes('current') ? [] : []
  };

  let html = '<div class="array-container"><div class="array-row">';
  array.forEach((value, index) => {
    const pointerNames = [];
    let primaryPointer = null;
    Object.entries(pointers).forEach(([name, ptr]) => {
      if (ptr.index === index) {
        pointerNames.push(name);
        if (!primaryPointer) primaryPointer = name;
      }
    });

    let classes = 'array-cell';
    let dataAttrs = `data-index="${index}"`;
    if (primaryPointer) {
      classes += ` pointer pointer-${pointerNames.indexOf(primaryPointer) + 1}`;
      dataAttrs += ` data-pointer="${pointers[primaryPointer].label || primaryPointer}"`;
    }
    if (sortedIndices.has(index) || (viz.sorted || []).includes(index)) classes += ' sorted';
    if ((viz.comparing || []).includes(index) || (highlights.includes('comparison') && pointerNames.length > 0)) classes += ' comparing';
    if ((viz.swapping || []).includes(index) || highlights.includes('swap')) classes += ' swapping';
    if ((viz.current || []).includes(index) || highlights.includes('current')) classes += ' current';
    if ((viz.indices || []).includes(index)) classes += ' highlighted';
    if ((viz.pointers || []).some(p => pointers[p]?.index === index)) classes += ' pointer-active';
    html += `<div class="${classes}" ${dataAttrs}>${escapeHtml(value)}</div>`;
  });
  html += '</div>';

  if (Object.keys(pointers).length > 0) {
    html += '<div class="array-labels">';
    Object.entries(pointers).forEach(([name, ptr], i) => {
      const color = getPointerColor(i);
      const isActive = (viz.pointers || []).includes(name);
      const labelClass = isActive ? 'array-label active' : 'array-label';
      html += `<span class="${labelClass}"><span class="dot" style="background: ${color}"></span>${ptr.label || name}: index ${ptr.index}</span>`;
    });
    if (sortedIndices.size > 0) {
      html += `<span class="array-label"><span class="dot sorted"></span>Sorted: ${Array.from(sortedIndices).join(', ')}</span>`;
    }
    html += '</div>';
  }
  html += '</div>';
  els.stageCanvas.innerHTML = html;
}

// --- Non-array visualizers (tree / heap level-order, graph, list, grid) ---
function _cellHtml(value, index, extraClass, pointerLabel) {
  const cls = 'array-cell' + (extraClass ? ' ' + extraClass : '');
  const ptr = pointerLabel ? ` data-pointer="${escapeHtml(pointerLabel)}"` : '';
  return `<div class="${cls}" data-index="${index}"${ptr}>${escapeHtml(value === null || value === undefined ? 'null' : value)}</div>`;
}
function renderLevelBoxes(levelArr, step) {
  if (!levelArr || !levelArr.length) {
    els.stageCanvas.innerHTML = '<div class="stage-placeholder"><p>Empty for now — ' + escapeHtml(step.message || 'elements will appear here') + '</p></div>';
    return;
  }
  const visit = step.data?.visit;
  const curPtr = step.pointers?.current;
  const currentVal = (curPtr && typeof curPtr === 'object' && 'index' in curPtr) ? null : curPtr;
  let html = '<div class="array-container">';
  let firstHit = true;
  let start = 0, depth = 0;
  while (start < levelArr.length) {
    const end = Math.min(levelArr.length, start * 2 + 2 > start + Math.pow(2, depth) ? start + Math.pow(2, depth) : levelArr.length);
    const rowEnd = Math.min(levelArr.length, start + Math.pow(2, depth));
    html += '<div class="array-row" style="justify-content:center;min-height:84px;align-items:flex-end;">';
    for (let i = start; i < rowEnd; i++) {
      const v = levelArr[i];
      let extra = '';
      const isHit = firstHit && v !== null && v !== undefined && (v === visit || v === currentVal);
      if (isHit) { extra = 'current highlighted'; firstHit = false; }
      html += _cellHtml(v, i, extra, isHit ? 'current' : '');
    }
    html += '</div>';
    start = rowEnd;
    depth++;
    if (depth > 10) break;
  }
  html += '</div>';
  els.stageCanvas.innerHTML = html;
}
function renderGraphBoxes(graph, step) {
  const nodesRaw = graph.nodes || [];
  const edgesRaw = graph.edges || [];
  const nodeId = (n) => (n && typeof n === 'object') ? (n.id ?? n.label ?? n.val) : n;
  const nodes = nodesRaw.map(nodeId);
  const cur = step.pointers?.current ?? step.data?.current ?? step.data?.visit;
  const currentId = (cur && typeof cur === 'object' && 'index' in cur) ? null : cur;
  const visitedArr = Array.isArray(step.variables?.visited) ? step.variables.visited : [];
  let html = '<div class="array-container"><div class="array-row" style="flex-wrap:wrap;justify-content:center;max-width:720px;">';
  nodes.forEach((id, i) => {
    let extra = '';
    if (currentId !== null && currentId !== undefined && String(id) === String(currentId)) extra = 'current highlighted';
    else if (visitedArr.map(String).includes(String(id))) extra = 'sorted';
    html += _cellHtml(id, i, extra, String(id) === String(currentId) ? 'current' : '');
  });
  html += '</div>';
  if (edgesRaw.length) {
    const edgeText = edgesRaw.map((e) => {
      if (Array.isArray(e)) return `${e[0]} — ${e[1]}${e[2] !== undefined ? ' (w=' + e[2] + ')' : ''}`;
      const a = e.from ?? e.u ?? e[0], b = e.to ?? e.v ?? e[1], w = e.weight ?? e.w;
      return `${a} — ${b}${w !== undefined ? ' (w=' + w + ')' : ''}`;
    }).join(' &nbsp;·&nbsp; ');
    html += `<div style="font-family:var(--font-mono);font-size:0.8rem;color:var(--text-muted);text-align:center;max-width:760px;">Edges: ${escapeHtml(edgeText)}</div>`;
  }
  html += '</div>';
  els.stageCanvas.innerHTML = html;
}
function renderListBoxes(nodes, step) {
  const vals = nodes.map(n => (n && typeof n === 'object') ? n.val : n);
  const ptrByIndex = {};
  Object.entries(step.pointers || {}).forEach(([name, p]) => {
    if (p && typeof p === 'object' && typeof p.index === 'number') ptrByIndex[p.index] = p.label || name;
    else if (typeof p === 'number') ptrByIndex[p] = name;
  });
  let html = '<div class="array-container"><div class="array-row">';
  vals.forEach((v, i) => {
    html += _cellHtml(v, i, ptrByIndex[i] ? 'pointer pointer-1' : '', ptrByIndex[i] || '');
    if (i < vals.length - 1) html += '<div style="align-self:center;color:var(--text-muted);font-size:1.2rem;padding:0 2px;">→</div>';
  });
  html += '</div></div>';
  els.stageCanvas.innerHTML = html;
}
function renderGridBoxes(grid, step) {
  const path = step.data?.path || step.data?.visitedPath || [];
  const pathSet = new Set(path.map(p => Array.isArray(p) ? p.join(',') : String(p)));
  let html = '<div class="array-container">';
  grid.forEach((row, r) => {
    html += '<div class="array-row" style="justify-content:center;">';
    row.forEach((v, c) => {
      const isPath = pathSet.has(r + ',' + c);
      html += _cellHtml(v, r * row.length + c, isPath ? 'current highlighted' : '', isPath ? 'current' : '');
    });
    html += '</div>';
  });
  html += '</div>';
  els.stageCanvas.innerHTML = html;
}

function renderMessage(step) {
  const { message, messageType, description } = step;
  if (!message) {
    els.messageBody.innerHTML = '<div class="stage-placeholder"><p>No message for this step</p></div>';
    return;
  }
  const iconMap = {
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>',
    success: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>',
    warning: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    comparison: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
    swap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 16l-4-4 4-4"/><path d="M17 8l4 4-4 4"/><line x1="3" y1="12" x2="21" y2="12"/></svg>',
    pointer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>'
  };
  const icon = iconMap[messageType] || iconMap.info;
  els.messageBody.innerHTML = `
    <div class="message-item">
      <div class="message-icon ${messageType}">${icon}</div>
      <div class="message-content">
        <div class="message-main">${escapeHtml(message)}</div>
        ${description ? `<div class="message-detail">${escapeHtml(description)}</div>` : ''}
      </div>
    </div>
  `;
  els.messageBody.scrollTop = els.messageBody.scrollHeight;
}

function renderVariables(variables, varHighlight = []) {
  const vars = variables || {};
  const names = (allVarNames && allVarNames.length)
    ? allVarNames.slice()
    : Object.keys(vars).filter((key) => !key.startsWith('sorted[') && key !== 'earlyExit' && key !== 'swapped');
  Object.keys(vars).forEach((k) => {
    if (!k.startsWith('sorted[') && k !== 'earlyExit' && k !== 'swapped' && !names.includes(k)) names.push(k);
  });
  if (!names.length) {
    els.variablesBody.innerHTML = '<div class="stage-placeholder" style="min-height: 100px;"><p>No variables yet in this topic</p></div>';
    els.varCount.textContent = '0';
    return;
  }
  els.varCount.textContent = names.length;
  let html = '';
  names.forEach((name) => {
    const has = vars[name] !== undefined;
    const value = vars[name];
    let valClass = 'var-value';
    let displayVal = has ? formatValue(value) : '—';
    const isHighlighted = has && (varHighlight || []).includes(name);
    if (has && Array.isArray(value)) valClass += ' array';
    else if (has && typeof value === 'number') valClass += ' number';
    else if (has && typeof value === 'string') valClass += ' string';
    else if (name.includes('ptr') || name === 'i' || name === 'j') valClass += ' pointer';
    if (isHighlighted) valClass += ' highlighted';
    html += `<div class="variable-card ${isHighlighted ? 'highlighted' : ''}"><div class="var-name">${escapeHtml(name)}${isHighlighted ? ' <span class="change-badge">changed</span>' : ''}</div><div class="${valClass}">${escapeHtml(displayVal)}</div></div>`;
  });
  els.variablesBody.innerHTML = html;
}

function formatValue(val) {
  if (val === null) return 'null';
  if (val === undefined) return 'undefined';
  if (Array.isArray(val)) return `[${val.join(', ')}]`;
  if (typeof val === 'object') return JSON.stringify(val);
  if (typeof val === 'string') return `"${val}"`;
  return String(val);
}

function renderOutput(output, outputHighlight = [], variables = {}, opts = {}) {
  if (!output && !opts.forceEmpty) {
    // Fallback: show result-like variables so the Output panel is never blank on step 1
    const resultKeys = ['result', 'answer', 'maxSoFar', 'maxEndingHere', 'found', 'gcd', 'primeCount', 'count', 'total', 'sum', 'maxSum', 'minLen', 'maxLen', 'index'];
    const found = resultKeys.filter((k) => variables && variables[k] !== undefined);
    if (found.length) {
      output = found.map((k) => `${k} = ${formatValue(variables[k])}`).join('\n');
    } else {
      els.outputBody.innerHTML = '<div class="stage-placeholder"><p>No output yet — output appears here as the algorithm runs</p></div>';
      return;
    }
  }
  const lines = (output || '').split('\n').filter(l => l.trim());
  if (!lines.length) {
    els.outputBody.innerHTML = '<div class="stage-placeholder"><p>Output cleared — press Play or Next to rebuild it step by step</p></div>';
    return;
  }
  let html = '<div class="output-content">';
  if (opts.preview) html += '<div class="output-preview-note">Final output (preview) — press Play or Next and it rebuilds line by line as each step runs</div>';
  lines.forEach((line, index) => {
    const isHighlighted = outputHighlight.includes(index);
    const lineClass = isHighlighted ? 'output-line stdout highlighted' : 'output-line stdout';
    html += `<div class="${lineClass}"><span class="output-prompt">${isHighlighted ? '>>' : '>'}</span> ${escapeHtml(line)}</div>`;
  });
  html += '</div>';
  els.outputBody.innerHTML = html;
  els.outputBody.scrollTop = els.outputBody.scrollHeight;
}

function renderStepsList() {
  if (!player || !player.steps.length) {
    els.stepsBody.innerHTML = '<div class="stage-placeholder"><p>No steps generated</p></div>';
    return;
  }
  let html = '';
  player.steps.forEach((step, index) => {
    const status = index < player.currentStep ? 'completed' : index === player.currentStep ? 'active' : 'pending';
    const preview = step.message ? step.message.substring(0, 80) : step.description || 'Step ' + (index + 1);
    html += `<div class="step-item ${status}" data-step="${index}" role="button" tabindex="0" aria-label="Step ${index + 1}: ${preview}"><span class="step-num">${index + 1}</span><span>${escapeHtml(preview)}${preview.length >= 80 ? '...' : ''}</span></div>`;
  });
  els.stepsBody.innerHTML = html;
  $$('.step-item', els.stepsBody).forEach(item => {
    item.addEventListener('click', () => { const stepIndex = parseInt(item.dataset.step); player.goTo(stepIndex); });
    item.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); item.click(); } });
  });
}

function highlightCurrentStep(currentStep) {
  $$('.step-item', els.stepsBody).forEach((item, index) => {
    item.classList.remove('active', 'completed', 'pending');
    if (index < currentStep) item.classList.add('completed');
    else if (index === currentStep) item.classList.add('active');
    else item.classList.add('pending');
  });
  const active = $('.step-item.active', els.stepsBody);
  if (active && els.stepsBody) {
    const cRect = els.stepsBody.getBoundingClientRect();
    const aRect = active.getBoundingClientRect();
    if (aRect.top < cRect.top || aRect.bottom > cRect.bottom) {
      els.stepsBody.scrollTop += (aRect.top - cRect.top) - els.stepsBody.clientHeight / 2 + aRect.height / 2;
    }
  }
}

// New function to highlight step list with stepHighlight
function renderStepListHighlight(stepHighlight) {
  if (stepHighlight === undefined || stepHighlight === null) return;
  $$('.step-item', els.stepsBody).forEach((item, index) => {
    item.classList.remove('active', 'completed', 'pending');
    if (index < stepHighlight) item.classList.add('completed');
    else if (index === stepHighlight) item.classList.add('active');
    else item.classList.add('pending');
  });
  const active = $('.step-item.active', els.stepsBody);
  if (active && els.stepsBody) {
    const cRect = els.stepsBody.getBoundingClientRect();
    const aRect = active.getBoundingClientRect();
    if (aRect.top < cRect.top || aRect.bottom > cRect.bottom) {
      els.stepsBody.scrollTop += (aRect.top - cRect.top) - els.stepsBody.clientHeight / 2 + aRect.height / 2;
    }
  }
}

// ========================================
// Code Panel
// ========================================

const CODE_KEY_OVERRIDES = {
  'binary-tree-traversals': 'treeTraversals',
  'list-reverse': 'singlyLinkedList', 'list-middle': 'singlyLinkedList',
  'cycle-detection': 'singlyLinkedList', 'merge-sorted-lists': 'singlyLinkedList',
  'grid-dp': 'gridDP', 'move-zeroes': 'twoPointers', 'longest-substring': 'slidingWindow',
  'subarray-sum-k': 'prefixSums', 'lower-upper-bounds': 'binarySearch',
  'first-last-occurrence': 'firstLastOccurrence', 'merge-sorted-lists-heap': 'mergeKSortedLists',
  'graph-representation': 'graphRepresentation', 'heap-operations': 'minHeap',
  'array-traversal': 'arrayTraversal', 'frequency-count': 'frequencyTable',
  'matrix-traversal': 'matrixTraversal', 'big-o-basics': 'bigOBasics', 'amortized-analysis': 'amortizedAnalysis',
  'merge-intervals': 'intervalScheduling'
};
function codeKeyForSlug(slug) {
  if (CODE_KEY_OVERRIDES[slug]) return CODE_KEY_OVERRIDES[slug];
  const camel = slug.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
  return ALGORITHM_CODE[camel] ? camel : slug;
}
function updateCodePanel(slug) {
  const codeMap = ALGORITHM_CODE[codeKeyForSlug(slug)] || ALGORITHM_CODE.bubbleSort;
  const code = codeMap[currentLanguage] || codeMap.java;
  renderCode(code, currentLanguage);
}

// Movable/resizable panels (Tier 1, DSA): Code, Visualization, Output, Algorithm Steps.
// Shared implementation: makePanelMovable in common.js — drag header to move,
// bottom-right corner grip to resize, corner ↺ button (or double-click) restores original place/size.
function setupCodePanelDragResize() {
  [els.codePanel, $('#stagePanel'), $('#outputPanel'), $('#stepsPanel')].forEach((panel) => {
    if (panel) makePanelMovable(panel);
  });
}

// Most generators don't set exact line numbers — infer the executing line from the step
// message/type by scoring code lines, so the code highlights on every topic (like the reference).
function inferCodeLines(step) {
  const elsLines = $$('.code-line', els.codeEditor);
  if (!elsLines.length || !step) return [];
  const texts = elsLines.map((e) => (e.querySelector('.line-code')?.textContent || e.textContent || ''));
  const msg = (step.message || '').toLowerCase();
  const type = step.messageType || '';
  const scored = texts.map((t, i) => {
    const lt = t.toLowerCase();
    let s = 0;
    if ((type === 'swap' || /swap/.test(msg)) && /(swap|temp)/.test(lt)) s += 3;
    if ((type === 'comparison' || /compar|greater|less|equal|is true|false/.test(msg)) && /if\s*\(.*(>|<|==|!=|>=|<=)/.test(lt)) s += 3;
    if (/push|enqueue|offer|append/.test(msg) && /(push|offer|append|\.add\()/.test(lt)) s += 3;
    if (/pop|dequeue|poll/.test(msg) && /(pop|poll|remove|shift)/.test(lt)) s += 3;
    if (/return|found|complete|done/.test(msg) && /return/.test(lt)) s += 2;
    if (/loop|pass|iteration|for each|travers/.test(msg) && /(for\s*\(|while\s*\()/.test(lt)) s += 2;
    if (/sort/.test(msg) && /sort/.test(lt)) s += 3;
    if (/hash|map|complement|seen/.test(msg) && /(map|put|containskey|getordefault)/.test(lt)) s += 2;
    if (/dp\[|dp\s*=/ .test(msg) && /dp/.test(lt)) s += 2;
    if ((/max|extend|greater/.test(msg)) && /(math\.max)/.test(lt)) s += 3;
    if ((/min|smaller/.test(msg)) && /(math\.min)/.test(lt)) s += 3;
    const msgWords = new Set(msg.split(/[^a-z0-9]+/).filter((w) => w.length > 3));
    lt.split(/[^a-z0-9]+/).forEach((w) => { if (w.length > 3 && msgWords.has(w)) s += 1.5; });
    return { line: i + 1, s };
  }).filter((x) => x.s > 0).sort((a, b) => b.s - a.s || a.line - b.line);
  if (!scored.length) return [1];
  return scored.slice(0, 2).map((x) => x.line);
}
function codeLinesForStep(step) {
  const total = $$('.code-line', els.codeEditor).length;
  if (step?.codeHighlight && step.codeHighlight.length) {
    const valid = step.codeHighlight.filter((n) => n >= 1 && n <= total);
    if (valid.length) return valid;
  }
  return inferCodeLines(step);
}

function renderCode(code, language) {
  const highlighted = highlightCode(code, language);
  els.codeContent.innerHTML = highlighted;
  els.codeEditor.scrollTop = 0;
}

function highlightCodeLine(lineNumbers) {
  const lines = Array.isArray(lineNumbers) ? lineNumbers : (lineNumbers ? [lineNumbers] : []);
  let firstHit = null;
  $$('.code-line', els.codeEditor).forEach((line, index) => {
    if (lines.includes(index + 1)) {
      line.classList.add('current');
      if (!firstHit) firstHit = line;
    }
    else line.classList.remove('current');
  });
  // Scroll only inside the code box (never the whole page)
  if (firstHit && els.codeEditor) {
    const cRect = els.codeEditor.getBoundingClientRect();
    const lRect = firstHit.getBoundingClientRect();
    els.codeEditor.scrollTop += (lRect.top - cRect.top) - els.codeEditor.clientHeight / 2 + lRect.height / 2;
  }
}

// ========================================
// Complexity Panel
// ========================================

function updateComplexityPanel(slug) {
  const complexities = {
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
  const c = complexities[slug] || complexities['bubble-sort'];
  els.timeComplexity.textContent = c.time;
  els.spaceComplexity.textContent = c.space;
  let badges = '';
  if (c.stable) badges += '<span class="badge" style="background: var(--success-light); color: var(--success); padding: 2px 8px; border-radius: 4px;">Stable</span>';
  if (c.inPlace) badges += '<span class="badge" style="background: var(--primary-light); color: var(--primary); padding: 2px 8px; border-radius: 4px;">In-Place</span>';
  els.algoProperties.innerHTML = badges || '<span style="color: var(--text-muted);">—</span>';
  if (els.complexityExplain) els.complexityExplain.innerHTML = explainComplexity(slug, c.time, c.space);
}

// Plain-words explanation of Time/Space for anyone new to Big O:
// what the notation means in everyday terms, plus what happens when input doubles.
function explainComplexity(slug, time, space) {
  const t = String(time || ''), s = String(space || '');
  const timeLine = (() => {
    if (slug === 'big-o-basics') return ['Big O is a growth label, not a stopwatch time. Fastest → slowest: O(1) &lt; O(log n) &lt; O(n) &lt; O(n log n) &lt; O(n²) &lt; O(2ⁿ). Bigger label = work grows faster as input grows.', 'O(n) doubles, O(n²) quadruples, O(log n) adds just 1 step, O(2ⁿ) explodes.'];
    if (slug === 'amortized-analysis') return ['Most adds cost almost nothing (O(1)), but one add in a while copies everything (O(n)). Spread over all adds, the average is O(1) each — like paying a big bill in small daily bits.', 'Total copying for n adds stays under 2n, even though one unlucky add is slow.'];
    if (/build/i.test(t)) return [`Two parts: building the structure costs ${t.split(',')[0].replace('O(', '').replace(')', '') ? t : ''} once, after that each query is nearly instant.`, 'Build once, query many times — the build cost is paid back quickly.'];
    if (/n!/.test(t)) return [`${t} — factorial: try every ordering. 5 items = 120 tries, 10 items = 3,628,800 tries.`, 'Adding one item multiplies the work by the new size — only tiny inputs survive.'];
    if (/2\^|2ⁿ/.test(t)) return [`${t} — exponential: one more item doubles the choices (like subsets: each item, in or out).`, 'n=10 → 1,024 tries; n=20 → over a million. Work doubles per extra item.'];
    if (/n²|n\^2|m × n|mn|n × amount|nW/.test(t)) return [`${t} — quadratic / grid work: for every item (or cell) you do a whole row of work, like nested loops or filling a table.`, 'Double the input → about 4× the work. A 100×100 grid is 10,000 cells; 200×200 is 40,000.'];
    if (/α/.test(t)) return [`${t} — almost constant: union-find is so fast it is treated like O(1) in practice.`, 'Input can grow hugely and lookups still feel instant.'];
    if (/log range/.test(t)) return [`${t} — binary search halves a range each step, then runs a check. About log(range) checks total.`, 'Range up to a million → only about 20 checks.'];
    if (/n log n|× .*log|log n\) avg/i.test(t) || (/log/.test(t) && /n/.test(t) && !/avg, O\(n/.test(t) && t.includes('n'))) return [`${t} — a bit more than linear: roughly n steps times a small log factor (sorting/heap style).`, 'Double the input → slightly more than double the work. 1,000 items ≈ 10,000 operations.'];
    if (/log/.test(t)) return [`${t} — logarithmic: the search space halves every step, like binary search or a balanced tree/heap.`, '1,000,000 items → only about 20 steps. Ten times more input adds just ~3 steps.'];
    if (/O\(1\) avg/.test(t)) return [`${t} — a hash lookup is usually one quick step, though a rare collision can make it slower.`, 'Input size barely matters for a single lookup.'];
    if (/^O\(1\)|,\s*O\(1\)|O\(1\)/.test(t)) return [`${t} — constant: the same tiny amount of work no matter how big the input is (one array access, one push/pop).`, '1 item or 1 million items — still one step.'];
    if (/V \+ E|V\+E/.test(t)) return [`${t} — visit every node (V) and every connection/edge (E) once. Nothing is visited twice.`, 'Double the graph → roughly double the work.'];
    if (/VE/.test(t)) return [`${t} — repeat scanning all edges (E) once per node (V), e.g. Bellman-Ford relaxations.`, 'Double nodes and edges → about 4× the work.'];
    if (/m \+ n|O\(n\)|O\(k\)|O\(L\)|O\(h\)|O\(m\)|O\(depth\)|O\(branches\)|O\(target|O\(u\)|O\(w\)/.test(t)) return [`${t} — linear: one pass over the input, a constant amount of work per item. 2× input = 2× work.`, '10 items ≈ 10 steps, 1,000 items ≈ 1,000 steps, 1 million ≈ 1 million steps.'];
    if (/C\(n,k\)/.test(t)) return [`${t} — one unit of work per combination chosen, times the size of each answer.`, 'Growth depends on how many combinations there are — it peaks near k = n/2.'];
    if (/4\^L/.test(t)) return [`${t} — at each letter of the word you branch 4 ways on the grid, so longer words explode quickly.`, 'One extra letter multiplies the paths by up to 4.'];
    return [`${t} — how the running time grows as the input grows. Smaller growth = faster on large inputs.`, 'Compare doubling the input size and watch the pattern above.'];
  })();
  const spaceLine = (() => {
    if (slug === 'big-o-basics') return ['Space Big O is the same growth idea, but for memory instead of time.', 'O(1) memory stays flat; O(n) memory doubles when input doubles.'];
    if (/^O\(1\)$/.test(s) || s === 'O(1)') return [`${s} — almost no extra memory: just a few variables, however big the input is.`, 'Memory stays the same even for huge inputs.'];
    if (/log|stack|h\)|depth/.test(s)) return [`${s} — a little extra memory for the call stack / recursion depth along one path, not for every item.`, 'Grows very slowly — like the depth of a tree.'];
    if (/V \+ E/.test(s)) return [`${s} — stores the graph itself: one slot per node plus every edge, so all connections are kept.`, 'Double the graph → roughly double the memory.'];
    if (/n²|mn|m × n/.test(s)) return [`${s} — a full table with a cell for every pair/cell of the input (e.g. a DP or grid table).`, 'Double both dimensions → about 4× the memory.'];
    if (/O\(n\)|O\(V\)|O\(amount\)|O\(nodes\)|O\(E|O\(k\)|O\(u\)|O\(w\)|O\(L\)/.test(s)) return [`${s} — memory grows with the input: roughly one extra slot per item/node/answer stored.`, '10× the input → about 10× the memory.'];
    return [`${s} — extra memory used while running, beyond the input itself.`, 'Compare doubling the input and watch the pattern.'];
  })();
  return `<p style="margin:0 0 6px;"><b>Time, in plain words:</b> ${timeLine[0]}<br><span style="color:var(--text-dim);">If input doubles:</span> ${timeLine[1]}</p>`
    + `<p style="margin:0;"><b>Space, in plain words:</b> ${spaceLine[0]}<br><span style="color:var(--text-dim);">If input doubles:</span> ${spaceLine[1]}</p>`;
}

// ========================================
// Event Listeners
// ========================================

function setupEventListeners() {
  els.btnFirst?.addEventListener('click', () => { if (player) player.goTo(0); });
  els.btnPrev?.addEventListener('click', () => { if (player) player.prev(); });
  els.btnNext?.addEventListener('click', () => { if (player) player.manualNavigate('next'); });
  els.btnLast?.addEventListener('click', () => { if (player) player.goTo(player.steps.length - 1); });
  els.btnReset?.addEventListener('click', () => { if (player) player.reset(); });
  els.btnPlayPause?.addEventListener('click', () => { if (player) player.togglePlay(); });
  els.speedSlider?.addEventListener('input', (e) => { if (!player) return; const speed = parseFloat(e.target.value); player.setSpeed(speed); els.speedValue.textContent = `${speed.toFixed(2)}×`; });
  els.progressContainer?.addEventListener('click', (e) => { if (!player) return; const rect = els.progressContainer.getBoundingClientRect(); const percent = (e.clientX - rect.left) / rect.width; const stepIndex = Math.floor(percent * player.steps.length); player.goTo(Math.min(stepIndex, player.steps.length - 1)); });
  els.languageSelect?.addEventListener('change', (e) => { currentLanguage = e.target.value; updateCodePanel(currentTopic.slug); const st = player?.getState?.()?.step; if (st) highlightCodeLine(codeLinesForStep(st)); });
  els.clearOutput?.addEventListener('click', () => { if (player && player.steps[player.currentStep]) { player.steps[player.currentStep].output = ''; player.steps[player.currentStep]._accOutput = ''; renderOutput('', [], {}, { forceEmpty: true }); } });
  els.resetView?.addEventListener('click', () => { els.stageCanvas.scrollLeft = 0; });
  els.copyCodeBtn?.addEventListener('click', async () => {
    try {
      const codeMap = ALGORITHM_CODE[currentTopic?.slug] || ALGORITHM_CODE.bubbleSort;
      const text = (codeMap && (codeMap[currentLanguage] || codeMap.java)) || els.codeContent?.textContent || '';
      await navigator.clipboard.writeText(text);
      const old = els.copyCodeBtn.textContent;
      els.copyCodeBtn.textContent = 'Copied!';
      setTimeout(() => { els.copyCodeBtn.textContent = old; }, 1200);
    } catch {}
  });
  window.addEventListener('resize', debounce(() => {}, 250));
  setupCodePanelDragResize();
}

function setupKeyboardShortcuts() {
  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') return;
    if (!player) return;
    switch (e.key) {
      case ' ': case 'Space': e.preventDefault(); player.togglePlay(); break;
      case 'ArrowRight': e.preventDefault(); if (player.manualNavigate) player.manualNavigate('next'); else player.next(); break;
      case 'ArrowLeft': e.preventDefault(); if (player.manualNavigate) player.manualNavigate('prev'); else player.prev(); break;
      case 'Home': e.preventDefault(); player.goTo(0); break;
      case 'End': e.preventDefault(); player.goTo(player.steps.length - 1); break;
      case 'r': case 'R': if (!e.ctrlKey && !e.metaKey) { e.preventDefault(); player.reset(); } break;
      case '0': case '1': case '2': case '3': case '4': case '5': case '6': case '7': case '8': case '9':
        if (!e.ctrlKey && !e.metaKey) { e.preventDefault(); const speeds = [1, 0.5, 2, 3, 1.5, 0.75, 0.25, 1.25, 1.75, 2.5]; const speed = speeds[parseInt(e.key)] || 1; player.setSpeed(speed); els.speedSlider.value = speed; els.speedValue.textContent = `${speed.toFixed(2)}×`; }
        break;
    }
  });
}

function updatePlayPauseButton(isPlaying) {
  if (isPlaying) { els.playIcon.style.display = 'none'; els.pauseIcon.style.display = 'block'; els.btnPlayPause.setAttribute('aria-label', 'Pause'); els.btnPlayPause.title = 'Pause (Space)'; if (els.playLabel) els.playLabel.textContent = 'Pause'; }
  else { els.playIcon.style.display = 'block'; els.pauseIcon.style.display = 'none'; els.btnPlayPause.setAttribute('aria-label', 'Play'); els.btnPlayPause.title = 'Play (Space)'; if (els.playLabel) els.playLabel.textContent = 'Play'; }
}

function announceStep(step) {
  const announcement = document.createElement('div');
  announcement.setAttribute('role', 'status');
  announcement.setAttribute('aria-live', 'polite');
  announcement.style.position = 'absolute';
  announcement.style.left = '-9999px';
  announcement.textContent = step.message;
  document.body.appendChild(announcement);
  setTimeout(() => announcement.remove(), 1000);
}

function showPlaceholder(message) {
  els.stageCanvas.innerHTML = `<div class="stage-placeholder"><p>${escapeHtml(message)}</p></div>`;
  els.messageBody.innerHTML = `<div class="stage-placeholder"><p>${escapeHtml(message)}</p></div>`;
}

function showError(message) {
  els.problemBody.innerHTML = `<div class="stage-placeholder" style="color: var(--danger);"><p>${escapeHtml(message)}</p></div>`;
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// ========================================
// Initialize on DOM Ready
// ========================================

document.addEventListener('DOMContentLoaded', init);

// Export for debugging
window.DSA = window.DSA || {};
window.DSA.lesson = { player: () => player, currentTopic: () => currentTopic };
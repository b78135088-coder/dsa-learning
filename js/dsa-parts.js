/**
 * DSA learn-in-parts ladders (mirrors the Programming parts ladder).
 *
 * Only topics whose final code genuinely stacks more than one idea get parts
 * here (a structure built first, then operations added one at a time).
 * Single-method algorithms (bubble sort, binary search, Kadane, Dijkstra…)
 * deliberately have NO parts — their code is already one small idea.
 *
 * Each part: { title, concept, code (Java), upto }
 *  - concept: beginner-simple explanation shown above the code (never spoken
 *    as a keyword definition — the one-line keyword meaning is the 🏷️ note).
 *  - upto: regex matched against step messages; the player keeps steps up to
 *    and including the LAST match, so steps/visualization/output/voice trace
 *    exactly the selected sub-code (the generators demo in build-up order).
 * Parts are Java-only, like most Programming ladders; other language tabs
 * show the full final code with a note pointing here.
 */
export const DSA_CODE_PARTS = {
  "singly-linked-list": {
    java: [
      { title: "1 · Node + traverse", upto: "^Traversal complete\\.",
        concept: "A linked list node holds a value (val) and a pointer (next) to the next node. head is the entry door. Traversing = starting at head and following .next until null. There is no index — travelling to node 100 means 100 hops.",
        code:
`public class SinglyLinkedList {
    static class ListNode {
        int val;
        ListNode next;
        ListNode(int val) { this.val = val; }
    }
    // build head -> ... from arr, return head
    public static ListNode build(int[] arr) {
        ListNode dummy = new ListNode(0);
        ListNode tail = dummy;
        for (int v : arr) { tail.next = new ListNode(v); tail = tail.next; }
        return dummy.next;
    }
    // follow .next from node to node — the only way to travel a list
    public static void traverse(ListNode head) {
        for (ListNode curr = head; curr != null; curr = curr.next)
            System.out.print(curr.val + " ");
        System.out.println();
    }
}` },
      { title: "2 · Add insert", upto: "^Inserted!",
        concept: "New idea: inserting in the middle is pointer rewiring in two moves. Find the node BEFORE the gap (prev), then newNode.next = prev.next and prev.next = newNode. Order matters — link forward first, or the rest of the list is lost.",
        code:
`public class SinglyLinkedList {
    static class ListNode {
        int val;
        ListNode next;
        ListNode(int val) { this.val = val; }
    }
    // build head -> ... from arr, return head
    public static ListNode build(int[] arr) {
        ListNode dummy = new ListNode(0);
        ListNode tail = dummy;
        for (int v : arr) { tail.next = new ListNode(v); tail = tail.next; }
        return dummy.next;
    }
    // follow .next from node to node — the only way to travel a list
    public static void traverse(ListNode head) {
        for (ListNode curr = head; curr != null; curr = curr.next)
            System.out.print(curr.val + " ");
        System.out.println();
    }
    // insert val at position pos (0-based; pos == length appends at the end)
    public static ListNode insertAt(ListNode head, int pos, int val) {
        ListNode node = new ListNode(val);
        if (pos == 0) { node.next = head; return node; }
        ListNode prev = head;
        for (int i = 0; i < pos - 1; i++) prev = prev.next;
        node.next = prev.next;   // new node points forward FIRST…
        prev.next = node;        // …then prev points at the new node
        return head;
    }
}` },
    ]
  },

  "trie": {
    java: [
      { title: "1 · Insert words only", upto: "^Mark end of \"",
        concept: "A trie stores words as paths of single letters: a-p-p-l-e is a chain of nodes. insert(word) walks (or creates) one node per letter and marks the last node isEnd = this word really ends here. No searching yet — just storing, one letter at a time.",
        code:
`public class Trie {
    static class Node { Node[] children = new Node[26]; boolean isEnd = false; }
    private Node root = new Node();
    public void insert(String word) {
        Node node = root;
        for (char c : word.toCharArray()) {
            int idx = c - 'a';
            if (node.children[idx] == null) node.children[idx] = new Node();
            node = node.children[idx];
        }
        node.isEnd = true;   // a complete word ends at this node
    }
}` },
    ]
  },

  "fenwick-tree": {
    java: [
      { title: "1 · Build with updates", upto: "^BIT: \\[",
        concept: "Fenwick (BIT) keeps prefix sums in a small tree[] array. update(i, delta) adds delta starting at i, then jumps i += lowbit(i) — lowbit(i) = i & -i is the size of the block ending at i — so every stored block covering position i gets fixed. Right now we only build/add values; no questions asked yet.",
        code:
`public class FenwickTree {
    private int[] bit;
    public FenwickTree(int n) { bit = new int[n+1]; }
    public void update(int i, int delta) {
        while (i < bit.length) { bit[i] += delta; i += i & -i; }
    }
}` },
      { title: "2 · Add prefix query", upto: "^Range sum\\[",
        concept: "New idea: query(i) adds up the blocks ending at i by jumping i -= lowbit(i) each time — only about log n blocks, and their total is the sum of the first i values. A range sum is then just query(r) − query(l−1) (that one-liner is in the final code).",
        code:
`public class FenwickTree {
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
}` },
    ]
  },

  "segment-tree": {
    java: [
      { title: "1 · Build the tree", upto: "^Tree built\\.",
        concept: "A segment tree is an array shaped like a binary tree over ranges: leaves hold single values, each parent holds the sum of its two children. build() fills the leaves first, then the parents bottom-up. No questions yet — just storing every range sum.",
        code:
`public class SegmentTree {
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
}` },
      { title: "2 · Add range query", upto: "^Query sum\\[",
        concept: "New idea: query(...) returns a node's whole stored sum when the node's range fits fully inside [ql, qr] — big fitted blocks answer instantly. Otherwise it asks the left and right children and adds their answers. That fitted-block shortcut is the whole trick.",
        code:
`public class SegmentTree {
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
}` },
    ]
  },
};

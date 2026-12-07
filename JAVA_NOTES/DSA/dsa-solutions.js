(function () {
  const solutionClass = "dsa-inline-solution";

  const snippets = {
    array: `int best = 0;\nfor (int value : values) {\n    // maintain the invariant for the values seen so far\n    best = Math.max(best, value);\n}`,
    prefix: `int[] prefix = new int[values.length + 1];\nfor (int i = 0; i < values.length; i++) {\n    prefix[i + 1] = prefix[i] + values[i];\n}\nint rangeSum = prefix[right + 1] - prefix[left];`,
    string: `int[] count = new int[26];\nfor (char ch : text.toCharArray()) {\n    count[ch - 'a']++;\n}`,
    binary: `int lo = 0, hi = values.length - 1;\nwhile (lo <= hi) {\n    int mid = lo + (hi - lo) / 2;\n    if (values[mid] == target) return mid;\n    if (values[mid] < target) lo = mid + 1;\n    else hi = mid - 1;\n}\nreturn -1;`,
    sort: `Arrays.sort(values);\nfor (int i = 1; i < values.length; i++) {\n    // sorted order makes the next comparison or pointer move safe\n}`,
    linked: `ListNode previous = null;\nListNode current = head;\nwhile (current != null) {\n    ListNode next = current.next;\n    current.next = previous;\n    previous = current;\n    current = next;\n}\nreturn previous;`,
    stack: `Deque<Integer> stack = new ArrayDeque<>();\nfor (int value : values) {\n    while (!stack.isEmpty() && stack.peek() < value) {\n        stack.pop();\n    }\n    stack.push(value);\n}`,
    hash: `Map<Integer, Integer> seen = new HashMap<>();\nfor (int i = 0; i < values.length; i++) {\n    int needed = target - values[i];\n    if (seen.containsKey(needed)) return new int[]{seen.get(needed), i};\n    seen.put(values[i], i);\n}\nreturn new int[0];`,
    backtracking: `void search(int start, List<Integer> path) {\n    if (complete(path)) answers.add(new ArrayList<>(path));\n    for (int choice = start; choice < choices.length; choice++) {\n        path.add(choices[choice]);\n        search(choice + 1, path);\n        path.remove(path.size() - 1);\n    }\n}`,
    tree: `int height(TreeNode node) {\n    if (node == null) return 0;\n    return 1 + Math.max(height(node.left), height(node.right));\n}`,
    bst: `boolean valid(TreeNode node, long low, long high) {\n    if (node == null) return true;\n    if (node.val <= low || node.val >= high) return false;\n    return valid(node.left, low, node.val)\n        && valid(node.right, node.val, high);\n}`,
    heap: `PriorityQueue<Integer> heap = new PriorityQueue<>();\nfor (int value : values) {\n    heap.offer(value);\n    if (heap.size() > k) heap.poll();\n}\nreturn heap.peek();`,
    graph: `Deque<Integer> queue = new ArrayDeque<>();\nboolean[] visited = new boolean[graph.size()];\nqueue.offer(start);\nvisited[start] = true;\nwhile (!queue.isEmpty()) {\n    int node = queue.poll();\n    for (int next : graph.get(node)) {\n        if (!visited[next]) {\n            visited[next] = true;\n            queue.offer(next);\n        }\n    }\n}`,
    greedy: `Arrays.sort(intervals, Comparator.comparingInt(a -> a[1]));\nint answer = 0, finish = Integer.MIN_VALUE;\nfor (int[] interval : intervals) {\n    if (interval[0] >= finish) {\n        answer++;\n        finish = interval[1];\n    }\n}`,
    dp: `int[] dp = new int[target + 1];\nArrays.fill(dp, Integer.MAX_VALUE / 2);\ndp[0] = 0;\nfor (int state = 1; state <= target; state++) {\n    for (int choice : choices) {\n        if (choice <= state) dp[state] = Math.min(dp[state],\n            dp[state - choice] + 1);\n    }\n}`, 
    bits: `int answer = 0;\nfor (int value : values) answer ^= value;\nreturn answer;`,
    trie: `TrieNode node = root;\nfor (char ch : word.toCharArray()) {\n    node = node.children.computeIfAbsent(ch, c -> new TrieNode());\n}\nnode.word = true;`,
    dsu: `int find(int x) {\n    return parent[x] == x ? x : (parent[x] = find(parent[x]));\n}\nvoid union(int a, int b) {\n    parent[find(a)] = find(b);\n}`,
    range: `Fenwick tree = new Fenwick(values.length);\nfor (int i = 0; i < values.length; i++) tree.add(i + 1, values[i]);\nint sum = tree.query(right + 1) - tree.query(left);`
  };

  function result(approach, complexity, kind = "array") {
    return { approach, complexity, code: snippets[kind] || snippets.array };
  }

  function solutionFor(title) {
    const name = title.toLowerCase();
    const specific = {
      "contains duplicate": { approach: "Insert each value into a set and return true when insertion fails, because the value has already appeared.", complexity: "O(n) expected time and O(n) auxiliary space.", code: `Set<Integer> seen = new HashSet<>();
for (int value : values) {
    if (!seen.add(value)) return true;
}
return false;` },
      "top k frequent elements": result("Count frequencies, then keep a min-heap of at most k entries so the least frequent candidate is removed first.", "O(n log k) time and O(n) space.", "heap"),
      "subarray sum equals k": result("Store the count of every prefix sum. If the current sum is s, earlier sum s - k identifies subarrays ending here.", "O(n) expected time and O(n) space.", "prefix"),
      "find the difference": result("XOR every character from both strings; equal characters cancel and the remaining bit pattern is the added character.", "O(n) time and O(1) auxiliary space for a fixed-width character representation.", "bits"),
      "product of array except self": result("Build prefix products into the output, then multiply by a running suffix product from right to left.", "O(n) time and O(1) auxiliary space excluding the output array.", "prefix"),
      "merge intervals": result("Sort by interval start and extend the last merged interval when the next interval overlaps; otherwise append a new interval.", "O(n log n) time and O(n) output space.", "sort"),
      "merge two sorted lists": result("Use a sentinel node and repeatedly attach the smaller current node, then append the remaining list.", "O(n + m) time and O(1) auxiliary space.", "linked"),
      "remove nth node from end": result("Advance a fast pointer n steps, then move fast and slow together. Slow's next node is the one to remove.", "O(n) time and O(1) auxiliary space.", "linked"),
      "reorder list": result("Find the midpoint, reverse the second half, then weave nodes from the first and reversed halves.", "O(n) time and O(1) auxiliary space.", "linked"),
      "merge k sorted lists": result("Place each non-empty list head in a min-heap, repeatedly extract the smallest node, and add its successor.", "O(n log k) time and O(k) heap space.", "heap"),
      "maximum subarray": result("Maintain the best subarray ending at the current value: either extend the previous sum or start at the current value.", "O(n) time and O(1) auxiliary space.", "array"),
      "best time to buy and sell stock": result("Track the lowest price seen so far and the best profit from selling today.", "O(n) time and O(1) auxiliary space.", "array"),
      "container with most water": result("Start at both ends and move the shorter wall, because moving the taller wall cannot increase the limiting height.", "O(n) time and O(1) auxiliary space.", "array"),
      "trapping rain water": result("Use left and right boundary maxima. Process the side with the smaller maximum because its trapped water is already determined.", "O(n) time and O(1) auxiliary space.", "array"),
      "maximum product subarray": result("Track both the largest and smallest product ending at each position because a negative value can swap their roles.", "O(n) time and O(1) auxiliary space.", "dp"),
      "climbing stairs": result("The number of ways to reach step i is the sum of the ways to reach i - 1 and i - 2; retain only the previous two values.", "O(n) time and O(1) auxiliary space.", "dp"),
      "house robber": result("For every house, choose the maximum of skipping it or taking it plus the best result two houses earlier.", "O(n) time and O(1) auxiliary space.", "dp"),
      "missing number": result("XOR all indexes and all values; every matching pair cancels and the missing value remains.", "O(n) time and O(1) auxiliary space.", "bits"),
      "number of 1 bits": result("Repeatedly clear the lowest set bit with n &= n - 1 and count how many times the operation succeeds.", "O(number of set bits) time and O(1) space.", "bits"),
      "counting bits": result("Use the recurrence bits[i] = bits[i >> 1] + (i & 1), reusing the answer for the number with its last bit removed.", "O(n) time and O(n) output space.", "bits"),
      "level order traversal": result("Use a queue and process exactly the current queue size before moving to the next tree level.", "O(n) time and O(w) queue space, where w is maximum width.", "graph"),
      "binary tree level order traversal": result("Use a queue and process exactly the current queue size before moving to the next tree level.", "O(n) time and O(w) queue space, where w is maximum width.", "graph"),
      "diameter of binary tree": result("Return subtree height while updating the answer with left height plus right height at every node.", "O(n) time and O(h) recursion space.", "tree"),
      "invert binary tree": result("Recursively swap the left and right child references at every node, or perform the same operation with a queue.", "O(n) time and O(h) recursion space.", "tree"),
      "sort colors": result("Maintain low, current, and high boundaries and place 0 left, 2 right, and 1 in the middle in one pass.", "O(n) time and O(1) auxiliary space.", "sort")
    };
    if (specific[name]) return specific[name];
    if (name.includes("count operations") || name.includes("amortized dynamic") || name.includes("brute-force") || name.includes("loop invariant") || name.includes("expected and worst") || name.includes("design a data structure") || name === "design from constraints") {
      return result("Write the smallest correct baseline first. Count the dominant loop or state transition, state the invariant, then choose the structure that removes the repeated work.", "Depends on the selected baseline; compare its time and auxiliary space with the optimized version.", "array");
    }
    if (name.includes("prefix") || name.includes("range sum query - immutable") || name.includes("corporate flight") || name.includes("car pooling")) return result("Build a prefix or difference array. Store boundary changes once, then accumulate them to answer every range or capacity state.", "O(n) preprocessing and O(1) query/update marking; O(n) auxiliary space.", "prefix");
    if (name.includes("palindrome") && !name.includes("longest palindromic")) return result("Use two pointers from both ends. Skip characters the problem excludes and stop when the normalized characters differ.", "O(n) time and O(1) auxiliary space.", "string");
    if (name.includes("anagram") || name.includes("group anagrams")) return result("Use a frequency signature as the canonical key. Equal signatures belong to the same group.", "O(n) time for a fixed alphabet per word; O(n) space for the counts and groups.", "string");
    if (name.includes("minimum size subarray")) return result("Expand the window while its sum is too small, then shrink it from the left while it remains valid. Record the shortest valid window.", "O(n) time because each pointer moves forward once and O(1) auxiliary space.", "array");
    if (name.includes("substring") || name.includes("window") || name.includes("repeating character") || name.includes("minimum window")) return result("Maintain a sliding window and its frequency state. Move the left boundary until the window satisfies the condition, then record the best valid window.", "O(n) time because both boundaries move forward; O(k) auxiliary space for the character counts.", "string");
    if (name.includes("string") || name.includes("decode") || name.includes("letter combinations")) return result("Scan the characters while maintaining the required count, stack, or builder state. Avoid creating a new substring inside the main loop.", "Usually O(n) time and O(n) output or auxiliary space.", "string");
    if (name.includes("binary search") || name.includes("first bad") || name.includes("koko") || name.includes("capacity to ship") || name.includes("first and last") || name.includes("search insert") || name.includes("rotated sorted")) return result("Define a monotonic predicate and a closed or half-open interval. Test the midpoint, discard the impossible half, and return the boundary maintained by the invariant.", "O(log n) time and O(1) iterative auxiliary space.", "binary");
    if (name.includes("median of two sorted arrays")) return result("Binary-search the partition in the smaller sorted array. Choose the partition where every left value is at most every right value, then compute the median from the boundary values.", "O(log(min(m, n))) time and O(1) auxiliary space.", "binary");
    if (name.includes("sort") || name.includes("merge intervals") || name.includes("meeting rooms") || name.includes("nearly sorted")) return result("Sort by the field that makes the next decision safe, then scan once while maintaining the current boundary or candidate set.", "Usually O(n log n) time for sorting and O(n) scan time; auxiliary space depends on the sort and output.", "sort");
    if (name.includes("linked list") || name.includes("merge two sorted") || name.includes("remove nth") || name.includes("reorder list") || name.includes("merge k") || name.includes("lru cache")) return result("Use a sentinel where head changes are possible. Keep references to previous/current/next, or use fast and slow pointers when the distance from an end matters.", "A single pass is O(n) time and O(1) auxiliary space; heap-based merging is O(n log k).", "linked");
    if (name.includes("parentheses") || name.includes("min stack") || name.includes("daily temperatures") || name.includes("reverse polish") || name.includes("largest rectangle") || name.includes("sliding window maximum")) return result("Use an ArrayDeque. Store unresolved indexes for monotonic problems and resolve them when a better current value appears.", "O(n) amortized time and O(n) worst-case auxiliary space.", "stack");
    if (name.includes("two sum") || name.includes("duplicate") || name.includes("consecutive") || name.includes("top k frequent") || name.includes("subarray sum") || name.includes("find the difference")) return result("Store earlier values, frequencies, or prefix states in a hash map/set. Look up the needed complement before inserting the current value.", "Expected O(n) time and O(n) auxiliary space; hash operations have O(1) expected cost.", "hash");
    if (name.includes("subsets") || name.includes("permutation") || name.includes("combination sum") || name.includes("n-queens") || name.includes("word search") || name.includes("word squares")) return result("Choose one candidate, recurse, undo the mutation, and prune choices that violate the constraint. Copy the path when recording an answer.", "Exponential in the number of choices in the worst case; recursion depth is usually O(n).", "backtracking");
    if (name.includes("binary search tree") || name.includes("validate bst") || name.includes("search and insert") || name.includes("delete node") || name.includes("kth smallest")) return result("Carry the valid lower and upper bounds or exploit the BST ordering. Inorder traversal is the natural way to enumerate sorted values.", "O(h) search/update time and O(h) recursion space; h is O(log n) only when balanced.", "bst");
    if (name.includes("binary tree") || name.includes("maximum depth") || name.includes("invert") || name.includes("level order") || name.includes("diameter") || name.includes("lowest common ancestor") || name.includes("serialize")) return result("Traverse recursively for subtree properties or use a queue for level order. Return the information the parent needs and combine the child results.", "O(n) time and O(h) DFS stack or O(w) BFS queue space.", "tree");
    if (name.includes("heap") || name.includes("kth largest") || name.includes("median from data") || name.includes("task scheduler") || name.includes("priority") || name.includes("top k")) return result("Keep only the best candidates in a PriorityQueue. Use two heaps when the answer is a moving median, and remove the least useful candidate when the bound is exceeded.", "O(n log k) for a bounded heap, O(log n) per heap operation, and O(k) or O(n) auxiliary space.", "heap");
    if (name.includes("graph") || name.includes("island") || name.includes("course schedule") || name.includes("rotting") || name.includes("network delay") || name.includes("clone") || name.includes("critical connection") || name.includes("word ladder") || name.includes("alien dictionary") || name.includes("cheapest flights") || name.includes("province") || name.includes("connected component")) return result("Represent neighbors with an adjacency list, mark nodes when they enter the worklist, and select BFS, DFS, topological sort, or shortest-path relaxation from the edge rules.", "BFS/DFS is O(V + E); weighted shortest paths depend on the algorithm and use O(V + E) storage.", "graph");
    if (name.includes("greedy") || name.includes("jump game") || name.includes("assign cookies") || name.includes("non-overlapping") || name.includes("partition labels") || name.includes("gas station") || name.includes("refueling")) return result("Sort or scan using the exchange-safe local choice. State why replacing an optimal solution's first choice with this choice does not make the remainder worse.", "Usually O(n log n) with sorting or O(n) for a direct scan; auxiliary space is O(1) to O(n).", "greedy");
    if (name.includes("dynamic") || name.includes("climbing") || name.includes("house robber") || name.includes("coin change") || name.includes("increasing subsequence") || name.includes("common subsequence") || name.includes("edit distance") || name.includes("regular expression") || name.includes("burst balloons") || name.includes("maximum product") || name.includes("maximal rectangle") || name.includes("stock iv")) return result("Define the smallest state that determines the future, write its transition and base case, then fill states in dependency order. Compress dimensions only after the full recurrence works.", "Number of states multiplied by transitions; common solutions use O(n), O(nm), or O(n²) time and matching table space.", "dp");
    if (name.includes("bit") || name.includes("single number") || name.includes("1 bits") || name.includes("counting bits") || name.includes("missing number")) return result("Use masks, shifts, or XOR identities. XOR cancels equal pairs, and clearing the lowest set bit counts set bits without examining every zero.", "O(n) for a scan or O(number of bits) for one integer; O(1) auxiliary space.", "bits");
    if (name.includes("trie") || name.includes("add and search")) return result("Walk one trie node per character, creating missing children on insertion. For wildcards, DFS over every child at the wildcard position.", "O(L) for ordinary operations; wildcard search can branch over the alphabet. Space is proportional to stored characters.", "trie");
    if (name.includes("union") || name.includes("redundant") || name.includes("account") || name.includes("minimum spanning") || name.includes("min cost to connect")) return result("Initialize each item as its own component. Find roots with path compression and union roots by size/rank; for an MST, process edges from smallest to largest.", "O(m α(n)) for m union/find operations or O(E log E) including Kruskal sorting; O(n) auxiliary space.", "dsu");
    if (name.includes("range sum") || name.includes("smaller numbers") || name.includes("calendar")) return result("Use coordinate compression where needed, then update/query a Fenwick or segment tree while preserving the node aggregate invariant.", "O(log n) per update/query and O(n) storage.", "range");
    if (name.includes("find minimum") || name.includes("maximum subarray") || name.includes("best time") || name.includes("container with most water") || name.includes("trapping rain")) return result("Scan while keeping the best prefix state, or use two boundaries and move the side that cannot improve the current answer.", "O(n) time and O(1) auxiliary space for the optimized scan.", "array");
    return result("Translate the problem into the section's core invariant, implement the smallest correct version, and test empty, singleton, duplicate, sorted, and maximum-size inputs.", "State the bound from the chosen structure; the baseline solution uses O(n) time and O(n) auxiliary space unless the input can be processed in place.", "array");
  }

  function escapeHtml(value) {
    return value.replace(/[&<>"']/g, (character) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
  }

  function addSolution(node, title) {
    if (node.querySelector(`.${solutionClass}`)) return;
    const solution = solutionFor(title);
    const details = document.createElement("details");
    details.className = solutionClass;
    details.innerHTML = `<summary>Java solution</summary><div class="dsa-inline-solution__body"><p><strong>Approach:</strong> ${solution.approach}</p><p><strong>Time and space:</strong> ${solution.complexity}</p><pre class="dsa-inline-solution__code"><code>${escapeHtml(solution.code)}</code></pre></div>`;
    node.append(details);
  }

  document.querySelectorAll(".dsa-problem-list > li").forEach((item) => {
    const title = item.querySelector("strong")?.textContent.trim();
    if (title) addSolution(item, title);
  });

  document.querySelectorAll(".dsa-problem-card").forEach((card) => {
    const title = card.querySelector(".dsa-problem-card__name")?.textContent.trim();
    if (title) addSolution(card, title);
  });
})();

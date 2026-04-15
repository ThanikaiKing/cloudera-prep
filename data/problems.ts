export type Difficulty = "Easy" | "Medium" | "Hard";
export type ProblemCategory =
  | "Sliding Window"
  | "Binary Search"
  | "DP"
  | "Hash Table"
  | "Linked List"
  | "Divide & Conquer"
  | "Greedy"
  | "Heap"
  | "Two Pointers"
  | "BFS"
  | "Backtracking"
  | "Monotonic Deque"
  | "Tree"
  | "Array";

export interface Problem {
  id: string;
  name: string;
  lcNumber: number;
  difficulty: Difficulty;
  category: ProblemCategory;
  url: string;
  tags: string[];
  notes: string;
}

export const problems: Problem[] = [
  // --- Hard ---
  {
    id: "subarrays-k-different",
    name: "Subarrays with K Different Integers",
    lcNumber: 992,
    difficulty: "Hard",
    category: "Sliding Window",
    url: "https://leetcode.com/problems/subarrays-with-k-different-integers/",
    tags: ["Sliding Window", "Hash Table"],
    notes:
      "Highest frequency Cloudera question. atMost(K) - atMost(K-1) trick. Maintain a frequency map inside the window.",
  },
  {
    id: "split-array-largest-sum",
    name: "Split Array Largest Sum",
    lcNumber: 410,
    difficulty: "Hard",
    category: "Binary Search",
    url: "https://leetcode.com/problems/split-array-largest-sum/",
    tags: ["Binary Search", "DP"],
    notes:
      "Binary search on answer: lo = max(nums), hi = sum(nums). Greedily check if you can split into ≤ m subarrays with max sum ≤ mid.",
  },
  {
    id: "lfu-cache",
    name: "LFU Cache",
    lcNumber: 460,
    difficulty: "Hard",
    category: "Hash Table",
    url: "https://leetcode.com/problems/lfu-cache/",
    tags: ["Hash Table", "Linked List", "Design"],
    notes:
      "System design flavour. Two HashMaps (key→node, freq→DLL) + minFreq tracker. O(1) get/put.",
  },
  {
    id: "number-of-ships",
    name: "Number of Ships in a Rectangle",
    lcNumber: 1274,
    difficulty: "Hard",
    category: "Divide & Conquer",
    url: "https://leetcode.com/problems/number-of-ships-in-a-rectangle/",
    tags: ["Divide & Conquer", "Geometry"],
    notes:
      "Divide rectangle into 4 quadrants recursively. Base case: single point. Prune quadrants where hasShips returns false.",
  },
  // --- Medium (Core) ---
  {
    id: "gas-station",
    name: "Gas Station",
    lcNumber: 134,
    difficulty: "Medium",
    category: "Greedy",
    url: "https://leetcode.com/problems/gas-station/",
    tags: ["Greedy", "Array"],
    notes:
      "If total gas ≥ total cost, solution exists. Track surplus; when it goes negative, reset start to next index.",
  },
  {
    id: "k-closest-points",
    name: "K Closest Points to Origin",
    lcNumber: 973,
    difficulty: "Medium",
    category: "Heap",
    url: "https://leetcode.com/problems/k-closest-points-to-origin/",
    tags: ["Heap", "Quickselect"],
    notes:
      "Max-heap of size K: push each point, pop when size > K. Or use quickselect for O(n) average.",
  },
  {
    id: "trapping-rain-water",
    name: "Trapping Rain Water",
    lcNumber: 42,
    difficulty: "Hard",
    category: "Two Pointers",
    url: "https://leetcode.com/problems/trapping-rain-water/",
    tags: ["Two Pointers", "Stack", "DP"],
    notes:
      "Two-pointer approach: track leftMax and rightMax. Water at i = min(leftMax, rightMax) - height[i]. Also asked in Cloudera senior Bengaluru round.",
  },
  {
    id: "sort-colors",
    name: "Sort Colors",
    lcNumber: 75,
    difficulty: "Medium",
    category: "Two Pointers",
    url: "https://leetcode.com/problems/sort-colors/",
    tags: ["Two Pointers", "Dutch National Flag"],
    notes:
      "Dutch National Flag: 3 pointers (lo, mid, hi). Swap 0s to lo, 2s to hi, skip 1s.",
  },
  {
    id: "longest-consecutive-sequence",
    name: "Longest Consecutive Sequence",
    lcNumber: 128,
    difficulty: "Medium",
    category: "Hash Table",
    url: "https://leetcode.com/problems/longest-consecutive-sequence/",
    tags: ["Hash Table", "Union Find"],
    notes:
      "Add all to HashSet. For each n where n-1 not in set (start of sequence), count consecutive. O(n).",
  },
  {
    id: "max-consecutive-ones-iii",
    name: "Max Consecutive Ones III",
    lcNumber: 1004,
    difficulty: "Medium",
    category: "Sliding Window",
    url: "https://leetcode.com/problems/max-consecutive-ones-iii/",
    tags: ["Sliding Window"],
    notes:
      "Sliding window: expand right, shrink left when zero count > K. Track max window size.",
  },
  {
    id: "letter-combinations",
    name: "Letter Combinations of a Phone Number",
    lcNumber: 17,
    difficulty: "Medium",
    category: "Backtracking",
    url: "https://leetcode.com/problems/letter-combinations-of-a-phone-number/",
    tags: ["Backtracking", "String"],
    notes:
      "Map digits to letters. Backtrack: for each digit, try all mapped letters, recurse on next digit.",
  },
  {
    id: "walls-and-gates",
    name: "Walls and Gates",
    lcNumber: 286,
    difficulty: "Medium",
    category: "BFS",
    url: "https://leetcode.com/problems/walls-and-gates/",
    tags: ["BFS", "Matrix"],
    notes:
      "Multi-source BFS from all gates simultaneously. Each empty room gets distance from nearest gate.",
  },
  {
    id: "shortest-path-binary-matrix",
    name: "Shortest Path in Binary Matrix",
    lcNumber: 1091,
    difficulty: "Medium",
    category: "BFS",
    url: "https://leetcode.com/problems/shortest-path-in-binary-matrix/",
    tags: ["BFS", "Matrix"],
    notes:
      "BFS from (0,0) to (n-1,n-1). 8-directional movement. Return path length or -1.",
  },
  {
    id: "task-scheduler",
    name: "Task Scheduler",
    lcNumber: 621,
    difficulty: "Medium",
    category: "Greedy",
    url: "https://leetcode.com/problems/task-scheduler/",
    tags: ["Greedy", "Heap", "Math"],
    notes:
      "Greedy: (maxFreq - 1) * (n + 1) + countOfMaxFreq. Answer is max(this formula, total tasks).",
  },
  {
    id: "longest-subarray-limit",
    name: "Longest Continuous Subarray With Absolute Diff ≤ Limit",
    lcNumber: 1438,
    difficulty: "Medium",
    category: "Monotonic Deque",
    url: "https://leetcode.com/problems/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/",
    tags: ["Monotonic Deque", "Sliding Window"],
    notes:
      "Two monotonic deques (max-deque, min-deque). Shrink window when max - min > limit.",
  },
  // --- Real Interview Questions ---
  {
    id: "diameter-binary-tree",
    name: "Diameter of Binary Tree",
    lcNumber: 543,
    difficulty: "Easy",
    category: "Tree",
    url: "https://leetcode.com/problems/diameter-of-binary-tree/",
    tags: ["Tree", "DFS"],
    notes:
      "Candidate was asked to give multiple approaches. DFS returning height; diameter at each node = leftH + rightH. Track global max.",
  },
  {
    id: "three-sum",
    name: "3Sum",
    lcNumber: 15,
    difficulty: "Medium",
    category: "Two Pointers",
    url: "https://leetcode.com/problems/3sum/",
    tags: ["Two Pointers", "Sorting"],
    notes:
      "Sort array. Fix one element, two-pointer on rest. Skip duplicates. Interviewers also probed HashMap collision handling.",
  },
  {
    id: "reverse-linked-list",
    name: "Reverse a Linked List",
    lcNumber: 206,
    difficulty: "Easy",
    category: "Linked List",
    url: "https://leetcode.com/problems/reverse-linked-list/",
    tags: ["Linked List"],
    notes:
      "Appeared in Madrid technical round. Iterative: prev/curr/next pointers. Recursive: reverse rest, set next.next = curr.",
  },
];

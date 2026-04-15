export interface ScheduleTask {
  id: string;
  label: string;
  topicSlug?: string;
  problemId?: string;
  type: "topic" | "problem" | "review";
}

export interface ScheduleDay {
  day: number;
  title: string;
  subtitle: string;
  focus: string;
  tasks: ScheduleTask[];
}

export const schedule: ScheduleDay[] = [
  {
    day: 0,
    title: "Day 0 — Setup",
    subtitle: "Today",
    focus: "Get oriented",
    tasks: [
      { id: "d0-t1", label: "Browse the app, bookmark pages", type: "review" },
      { id: "d0-t2", label: "Skim all topic summaries", type: "review" },
      { id: "d0-t3", label: "Review the LeetCode problem list", type: "review" },
    ],
  },
  {
    day: 1,
    title: "Day 1 — HR Round Prep",
    subtitle: "Tomorrow",
    focus: "Cloudera Concepts",
    tasks: [
      { id: "d1-t1", label: "What is Cloudera & its products", topicSlug: "cloudera-products", type: "topic" },
      { id: "d1-t2", label: "Cloudera SDX deep-dive", topicSlug: "cloudera-sdx", type: "topic" },
      { id: "d1-t3", label: "Apache Atlas architecture", topicSlug: "apache-atlas", type: "topic" },
      { id: "d1-t4", label: "Data lineage & cataloguing", topicSlug: "data-lineage-cataloguing", type: "topic" },
      { id: "d1-t5", label: "Spark vs MapReduce overview", topicSlug: "spark-mapreduce", type: "topic" },
    ],
  },
  {
    day: 2,
    title: "Day 2 — Java Concurrency I",
    subtitle: "Thread fundamentals",
    focus: "Java Threading",
    tasks: [
      { id: "d2-t1", label: "Thread lifecycle, Runnable vs Callable", topicSlug: "java-threading", type: "topic" },
      { id: "d2-t2", label: "Print Odd/Even using two threads", topicSlug: "java-threading", type: "topic" },
      { id: "d2-t3", label: "Blocking Queue with wait/notify", topicSlug: "blocking-queue", type: "topic" },
      { id: "d2-t4", label: "ThreadLocal deep-dive", topicSlug: "thread-local", type: "topic" },
      { id: "d2-t5", label: "Java OOP: Overloading vs Overriding", topicSlug: "java-oop", type: "topic" },
    ],
  },
  {
    day: 3,
    title: "Day 3 — Java Concurrency II",
    subtitle: "Patterns & pools",
    focus: "Advanced Concurrency",
    tasks: [
      { id: "d3-t1", label: "Producer-Consumer pattern", topicSlug: "producer-consumer", type: "topic" },
      { id: "d3-t2", label: "Job Scheduler in Java", topicSlug: "job-scheduler", type: "topic" },
      { id: "d3-t3", label: "ExecutorService & thread pools", topicSlug: "executor-service", type: "topic" },
      { id: "d3-t4", label: "HashTable vs ConcurrentHashMap", topicSlug: "hashtable-vs-chm", type: "topic" },
    ],
  },
  {
    day: 4,
    title: "Day 4 — Data Structures",
    subtitle: "Core implementations",
    focus: "DS Fundamentals",
    tasks: [
      { id: "d4-t1", label: "Implement a HashMap from scratch", topicSlug: "hashmap-impl", type: "topic" },
      { id: "d4-t2", label: "Trie data structure", topicSlug: "trie", type: "topic" },
      { id: "d4-t3", label: "LRU Cache (LinkedHashMap + manual)", topicSlug: "lru-cache", type: "topic" },
      { id: "d4-t4", label: "LFU Cache design", topicSlug: "lfu-cache", type: "topic" },
    ],
  },
  {
    day: 5,
    title: "Day 5 — Java Internals",
    subtitle: "Memory & GC",
    focus: "JVM Deep Dive",
    tasks: [
      { id: "d5-t1", label: "Java Memory Model (JMM)", topicSlug: "java-memory-model", type: "topic" },
      { id: "d5-t2", label: "GC tuning & collectors", topicSlug: "gc-tuning", type: "topic" },
      { id: "d5-t3", label: "HashMap internals deep-dive", topicSlug: "hashmap-impl", type: "topic" },
      { id: "d5-t4", label: "Review all Day 2–4 topics", type: "review" },
    ],
  },
  {
    day: 6,
    title: "Day 6 — LeetCode Hard Set",
    subtitle: "Challenging problems",
    focus: "Hard + Medium I",
    tasks: [
      { id: "d6-t1", label: "LFU Cache (LC 460)", problemId: "lfu-cache", type: "problem" },
      { id: "d6-t2", label: "Subarrays with K Different Integers (LC 992)", problemId: "subarrays-k-different", type: "problem" },
      { id: "d6-t3", label: "Split Array Largest Sum (LC 410)", problemId: "split-array-largest-sum", type: "problem" },
      { id: "d6-t4", label: "Number of Ships in a Rectangle (LC 1274)", problemId: "number-of-ships", type: "problem" },
      { id: "d6-t5", label: "Gas Station (LC 134)", problemId: "gas-station", type: "problem" },
      { id: "d6-t6", label: "K Closest Points to Origin (LC 973)", problemId: "k-closest-points", type: "problem" },
    ],
  },
  {
    day: 7,
    title: "Day 7 — LeetCode Medium Set",
    subtitle: "Core patterns",
    focus: "Medium II",
    tasks: [
      { id: "d7-t1", label: "Trapping Rain Water (LC 42)", problemId: "trapping-rain-water", type: "problem" },
      { id: "d7-t2", label: "Task Scheduler (LC 621)", problemId: "task-scheduler", type: "problem" },
      { id: "d7-t3", label: "Walls & Gates (LC 286)", problemId: "walls-and-gates", type: "problem" },
      { id: "d7-t4", label: "Shortest Path in Binary Matrix (LC 1091)", problemId: "shortest-path-binary-matrix", type: "problem" },
      { id: "d7-t5", label: "Sort Colors (LC 75)", problemId: "sort-colors", type: "problem" },
      { id: "d7-t6", label: "Longest Consecutive Sequence (LC 128)", problemId: "longest-consecutive-sequence", type: "problem" },
      { id: "d7-t7", label: "Max Consecutive Ones III (LC 1004)", problemId: "max-consecutive-ones-iii", type: "problem" },
      { id: "d7-t8", label: "Longest Subarray ≤ Limit (LC 1438)", problemId: "longest-subarray-limit", type: "problem" },
    ],
  },
  {
    day: 8,
    title: "Day 8 — Final Review",
    subtitle: "Day before technical round",
    focus: "Full Review",
    tasks: [
      { id: "d8-t1", label: "Diameter of Binary Tree (LC 543)", problemId: "diameter-binary-tree", type: "problem" },
      { id: "d8-t2", label: "3Sum — multiple approaches (LC 15)", problemId: "three-sum", type: "problem" },
      { id: "d8-t3", label: "Reverse Linked List (LC 206)", problemId: "reverse-linked-list", type: "problem" },
      { id: "d8-t4", label: "Letter Combinations (LC 17)", problemId: "letter-combinations", type: "problem" },
      { id: "d8-t5", label: "Review: HashMap collision & retrieval", topicSlug: "hashmap-impl", type: "topic" },
      { id: "d8-t6", label: "Review: ConcurrentHashMap internals", topicSlug: "hashtable-vs-chm", type: "topic" },
      { id: "d8-t7", label: "Mock interview practice", type: "review" },
    ],
  },
];

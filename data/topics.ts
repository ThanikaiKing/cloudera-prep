export type TopicCategory = "Cloudera" | "Java" | "DS" | "LeetCode";

export interface CodeBlock {
  title: string;
  language: string;
  code: string;
}

export interface Topic {
  slug: string;
  title: string;
  category: TopicCategory;
  icon: string;
  keyConcepts: string[];
  notes: string;
  codeBlocks: CodeBlock[];
  interviewTips: string[];
}

export const topics: Topic[] = [
  // ─── CLOUDERA ───────────────────────────────────────────
  {
    slug: "cloudera-products",
    title: "Cloudera & Its Products",
    category: "Cloudera",
    icon: "☁️",
    keyConcepts: [
      "CDP (Cloudera Data Platform)",
      "CDH (Cloudera Distribution for Hadoop)",
      "Cloudera Manager",
      "Workload XM",
      "DataHub",
      "Replication Manager",
      "Cloudera Machine Learning (CML)",
    ],
    notes: `**Cloudera** is an enterprise data cloud company that provides a platform for data management, analytics, and machine learning.

### Core Products

**CDP (Cloudera Data Platform)** — The unified platform, available as CDP Public Cloud, CDP Private Cloud, and CDP Hybrid.
- **CDP Public Cloud**: Runs on AWS, Azure, GCP. Provides DataHub clusters, Data Engineering, Data Warehouse, Machine Learning, and DataFlow services.
- **CDP Private Cloud**: On-premises deployment with CDP Private Cloud Base (replaces CDH/HDP) and CDP Private Cloud Plus (adds containerized workloads).

**CDH (Cloudera Distribution for Hadoop)** — Legacy Hadoop distribution bundling HDFS, YARN, MapReduce, Hive, HBase, Spark, Impala, etc. Now succeeded by CDP.

**Cloudera Manager** — Central admin console for provisioning, configuring, monitoring, and managing CDH/CDP clusters. Think of it as the "control plane."

**Workload XM** — Workload analytics and optimization. Provides insights into job performance, resource utilization, and cost optimization across clusters.

**DataHub** — Ephemeral, purpose-built compute clusters in CDP Public Cloud for specific workloads (ETL, streaming, data science).

**Replication Manager** — Manages data replication and disaster recovery across clusters and cloud environments.

**Cloudera Machine Learning (CML)** — Enterprise ML platform with model training, deployment, monitoring, and governance built on Kubernetes.

**Cloudera DataFlow (CDF)** — Real-time streaming powered by Apache NiFi, Kafka, Flink, and Schema Registry.

### Why Cloudera Matters
- Hybrid & multi-cloud data management
- Enterprise-grade security and governance via SDX
- Open-source at the core (Hadoop, Spark, Kafka, etc.)
- Single pane of glass for the entire data lifecycle`,
    codeBlocks: [],
    interviewTips: [
      "Know the difference between CDH (legacy) and CDP (current platform)",
      "Understand that CDP = hybrid cloud with SDX as the security/governance layer",
      "Be able to name 3–4 key services: DataHub, CML, CDF, Replication Manager",
      "Mention open-source roots — Hadoop, Spark, Kafka",
    ],
  },
  {
    slug: "cloudera-sdx",
    title: "Cloudera SDX",
    category: "Cloudera",
    icon: "🔒",
    keyConcepts: [
      "Shared Data Experience",
      "Apache Ranger (authorization)",
      "Apache Atlas (metadata & lineage)",
      "Centralized security policies",
      "Consistent governance across workloads",
    ],
    notes: `**SDX (Shared Data Experience)** is Cloudera's integrated security and governance layer that sits beneath all CDP services.

### Architecture
SDX provides a **shared metadata, security, and governance** layer that is consistent regardless of which compute engine accesses the data.

\`\`\`
┌────────────────────────────────────┐
│   Compute: Spark, Hive, Impala,   │
│   NiFi, Flink, CML                │
├────────────────────────────────────┤
│           SDX Layer                │
│  ┌──────────┐  ┌────────────────┐ │
│  │  Apache   │  │    Apache      │ │
│  │  Ranger   │  │    Atlas       │ │
│  │ (AuthZ)   │  │  (Metadata)    │ │
│  └──────────┘  └────────────────┘ │
├────────────────────────────────────┤
│   Storage: HDFS, S3, ADLS, GCS    │
└────────────────────────────────────┘
\`\`\`

### Key Components

**Apache Ranger** — Fine-grained, centralized authorization. Define policies like "User X can SELECT on table Y but cannot see column Z (masking)." Works across Hive, HDFS, Kafka, Solr, etc.

**Apache Atlas** — Metadata management and data governance. Provides:
- Type system for defining entities (table, column, process)
- Lineage tracking (where data came from, where it goes)
- Classification/tagging (PII, GDPR, etc.)
- Business glossary

**Key Properties of SDX:**
1. **Persistent** — Metadata and policies survive cluster creation/deletion
2. **Shared** — Same policies apply whether you query via Hive, Spark, or Impala
3. **Portable** — Works on-prem and in any public cloud
4. **Decoupled** — Security/governance is independent of compute

### How It Works in Practice
When a user runs a Spark query:
1. Spark requests data access
2. Ranger evaluates the user's policies → allows/denies/masks columns
3. Atlas records the lineage (which tables were read, what transformations occurred)
4. Audit logs are generated for compliance`,
    codeBlocks: [],
    interviewTips: [
      "SDX = Ranger (security) + Atlas (governance) as a shared layer",
      "Emphasize that policies persist across ephemeral compute clusters",
      "Mention column-level masking and row-level filtering via Ranger",
      "SDX is what differentiates CDP from vanilla Hadoop distributions",
    ],
  },
  {
    slug: "apache-atlas",
    title: "Apache Atlas",
    category: "Cloudera",
    icon: "🗺️",
    keyConcepts: [
      "Type system (entities, classifications, relationships)",
      "Hooks (Hive hook, Storm hook, Sqoop hook)",
      "REST API",
      "Lineage graph",
      "Business glossary & terms",
    ],
    notes: `**Apache Atlas** is an open-source metadata management and governance framework for Hadoop ecosystems.

### Architecture

\`\`\`
┌─────────────────────────────────┐
│         Atlas UI / REST API     │
├─────────────────────────────────┤
│         Atlas Core Server       │
│  ┌─────────┐  ┌──────────────┐ │
│  │  Type    │  │  Graph       │ │
│  │  System  │  │  Engine      │ │
│  │          │  │  (JanusGraph)│ │
│  └─────────┘  └──────────────┘ │
├─────────────────────────────────┤
│    Kafka (notifications)        │
│    Solr (full-text search)      │
│    HBase (graph storage)        │
└─────────────────────────────────┘
\`\`\`

### Type System
Atlas uses a **type system** to model metadata:
- **Entity types**: hive_table, hive_column, hive_db, hdfs_path, spark_process
- **Classification types**: PII, Sensitive, GDPR, Financial
- **Relationship types**: hive_table_columns (table → columns)
- **Struct types**: reusable attribute groups

### Hooks
Hooks are agents that run inside compute engines and publish metadata events to Atlas via Kafka:
- **Hive Hook** — captures CREATE TABLE, INSERT, SELECT lineage
- **Sqoop Hook** — captures data import/export metadata
- **Storm Hook** — captures topology metadata
- **Spark Atlas Connector** — captures Spark job lineage

### Lineage Graph
Atlas tracks **data lineage** as a directed graph:
- Nodes = entities (tables, columns, files)
- Edges = processes (ETL jobs, queries)
- Supports both **table-level** and **column-level** lineage
- Lineage answers: "Where did this data come from?" and "What depends on this data?"

### REST API Examples
- \`GET /api/atlas/v2/entity/guid/{guid}\` — get entity by GUID
- \`GET /api/atlas/v2/search/basic?typeName=hive_table&query=sales\` — search
- \`POST /api/atlas/v2/entity\` — create/update entity
- \`GET /api/atlas/v2/lineage/{guid}?direction=BOTH&depth=5\` — get lineage

### Business Glossary
- Define business terms (e.g., "Revenue", "Active Customer")
- Link terms to technical entities (hive_table.sales → "Revenue")
- Enables business users to discover data using business vocabulary`,
    codeBlocks: [],
    interviewTips: [
      "Know the type system: entity, classification, relationship",
      "Explain hooks — how metadata gets into Atlas automatically",
      "Be ready to draw the lineage graph concept on a whiteboard",
      "Mention JanusGraph as the underlying graph database",
    ],
  },
  {
    slug: "data-lineage-cataloguing",
    title: "Data Lineage & Cataloguing",
    category: "Cloudera",
    icon: "📊",
    keyConcepts: [
      "Table-level vs column-level lineage",
      "Atlas entities and processes",
      "Data catalogue = searchable metadata inventory",
      "Business glossary",
      "Impact analysis & root cause analysis",
    ],
    notes: `### Data Lineage

**Data lineage** tracks the origin, movement, and transformation of data through a system.

**Table-Level Lineage** — Shows which tables feed into which tables:
\`\`\`
raw_orders → cleaned_orders → order_summary → dashboard_revenue
\`\`\`

**Column-Level Lineage** — Tracks transformations at the column level:
\`\`\`
raw_orders.amount → cleaned_orders.amount_usd → order_summary.total_revenue
\`\`\`
Column-level lineage is more granular and useful for compliance (GDPR "right to know").

**Use Cases:**
- **Impact Analysis**: "If I change column X, what downstream reports break?"
- **Root Cause Analysis**: "This dashboard shows wrong numbers — where did the data come from?"
- **Compliance**: "Show me every transformation applied to PII data"

### Data Cataloguing

A **data catalogue** is a searchable inventory of all data assets in an organization.

**Key Features:**
1. **Discovery** — Search for tables, columns, files by name, tag, or business term
2. **Classification** — Auto-tag data as PII, financial, sensitive
3. **Documentation** — Business descriptions, owners, stewards
4. **Lineage** — Visual graph of data flow
5. **Access Control Integration** — Catalogue links to Ranger for permission checks

**Atlas as a Data Catalogue:**
- Entities represent data assets (tables, columns, databases)
- Classifications act as tags (PII, GDPR)
- Business glossary maps technical names to business terms
- Search API enables discovery
- Lineage API enables impact/root cause analysis

### How Cataloguing Works in Practice
1. Hive Hook publishes \`CREATE TABLE\` event → Atlas creates entity
2. Atlas auto-classifies columns matching PII patterns (SSN, email)
3. Data steward adds business glossary term "Customer Revenue"
4. Analyst searches catalogue for "revenue" → finds the table
5. Analyst views lineage → understands data flow before using it`,
    codeBlocks: [],
    interviewTips: [
      "Distinguish table-level vs column-level lineage clearly",
      "Connect lineage to compliance use cases (GDPR, SOX)",
      "Explain how Atlas serves as both lineage tracker AND catalogue",
      "Mention impact analysis as a key business value",
    ],
  },
  {
    slug: "spark-mapreduce",
    title: "Spark vs MapReduce",
    category: "Cloudera",
    icon: "⚡",
    keyConcepts: [
      "RDD / DataFrame / Dataset",
      "Transformations vs Actions",
      "MapReduce phases: Map → Shuffle → Reduce",
      "In-memory processing vs disk I/O",
      "DAG execution engine",
    ],
    notes: `### MapReduce

**MapReduce** is a programming model for distributed data processing:

1. **Map Phase** — Each mapper reads a split of input, applies a function, outputs key-value pairs
2. **Shuffle & Sort** — Framework groups all values by key across mappers
3. **Reduce Phase** — Each reducer processes all values for a key, outputs final result

**Limitations:**
- Writes intermediate results to disk (HDFS) between stages → slow
- Only two phases (map + reduce) → complex jobs need chaining
- No iterative processing support → bad for ML algorithms
- High latency for interactive queries

### Apache Spark

**Spark** is an in-memory distributed computing engine that replaces MapReduce.

**Core Abstractions:**
- **RDD (Resilient Distributed Dataset)** — Immutable, partitioned collection. Low-level API. Fault-tolerant via lineage.
- **DataFrame** — Distributed table with named columns. Optimized by Catalyst query planner. Preferred for ETL.
- **Dataset** — Type-safe DataFrame (Java/Scala only). Combines RDD type-safety with DataFrame optimizations.

**Transformations vs Actions:**
- **Transformations** (lazy): \`map\`, \`filter\`, \`groupBy\`, \`join\` — build a DAG, don't execute
- **Actions** (trigger execution): \`count\`, \`collect\`, \`save\`, \`show\` — trigger the DAG

**Why Spark is faster:**
1. **In-memory caching** — intermediate results stay in RAM
2. **DAG execution** — optimizes the entire job as a graph, not just map+reduce
3. **Pipelining** — multiple transformations fused into single stage
4. **Catalyst optimizer** — logical + physical plan optimization for DataFrames

### Spark vs MapReduce Comparison

| Feature | MapReduce | Spark |
|---------|-----------|-------|
| Speed | Disk-based, slow | In-memory, 10–100x faster |
| Ease of use | Verbose Java API | Concise API (Python/Scala/Java/R) |
| Processing | Batch only | Batch + Streaming + ML + Graph |
| Fault tolerance | Replication | RDD lineage recomputation |
| Iterative jobs | Poor (disk I/O each iteration) | Excellent (cache in memory) |
| Ecosystem | Hadoop only | Standalone, YARN, K8s, Mesos |`,
    codeBlocks: [
      {
        title: "MapReduce WordCount (Java)",
        language: "java",
        code: `public class WordCount {
    public static class TokenizerMapper
            extends Mapper<LongWritable, Text, Text, IntWritable> {
        private final static IntWritable one = new IntWritable(1);
        private Text word = new Text();

        public void map(LongWritable key, Text value, Context context)
                throws IOException, InterruptedException {
            StringTokenizer itr = new StringTokenizer(value.toString());
            while (itr.hasMoreTokens()) {
                word.set(itr.nextToken());
                context.write(word, one);
            }
        }
    }

    public static class IntSumReducer
            extends Reducer<Text, IntWritable, Text, IntWritable> {
        public void reduce(Text key, Iterable<IntWritable> values, Context context)
                throws IOException, InterruptedException {
            int sum = 0;
            for (IntWritable val : values) sum += val.get();
            context.write(key, new IntWritable(sum));
        }
    }
}`,
      },
      {
        title: "Spark WordCount (concise)",
        language: "python",
        code: `# Spark DataFrame API
df = spark.read.text("input.txt")
words = df.select(explode(split(col("value"), " ")).alias("word"))
word_counts = words.groupBy("word").count().orderBy(desc("count"))
word_counts.show()`,
      },
    ],
    interviewTips: [
      "Know the 3 MapReduce phases cold: Map → Shuffle/Sort → Reduce",
      "Explain why Spark is faster (in-memory, DAG, pipelining)",
      "Know RDD vs DataFrame vs Dataset and when to use each",
      "Transformations are lazy, actions trigger execution",
    ],
  },

  // ─── JAVA CONCURRENCY ──────────────────────────────────
  {
    slug: "java-threading",
    title: "Java Threading & Multithreading",
    category: "Java",
    icon: "🧵",
    keyConcepts: [
      "Thread lifecycle: New → Runnable → Running → Blocked/Waiting → Terminated",
      "Thread vs Runnable vs Callable",
      "synchronized, volatile, wait/notify",
      "Thread vs Process",
      "Daemon threads",
    ],
    notes: `### Thread vs Process

| Aspect | Process | Thread |
|--------|---------|--------|
| Memory | Separate address space | Shared heap, own stack |
| Creation | Expensive (fork) | Lightweight |
| Communication | IPC (pipes, sockets) | Shared memory |
| Crash impact | Isolated | Can crash entire process |

### Thread Lifecycle
\`\`\`
NEW → (start()) → RUNNABLE → (scheduler) → RUNNING
  → BLOCKED (waiting for lock)
  → WAITING (wait(), join())
  → TIMED_WAITING (sleep(), wait(timeout))
  → TERMINATED (run() completes)
\`\`\`

### Creating Threads
1. **Extend Thread** — simple but can't extend another class
2. **Implement Runnable** — preferred, separates task from thread
3. **Implement Callable<V>** — returns a result, can throw checked exceptions

### Synchronization
- **synchronized** keyword — intrinsic lock on object/class
- **volatile** — visibility guarantee, no caching; NOT atomic for compound operations
- **wait/notify** — must be called inside synchronized block; wait releases the lock

### What is synchronization?
Synchronization ensures only one thread at a time can execute a critical section. In Java:
- **Synchronized method**: locks the \`this\` object (or Class object for static)
- **Synchronized block**: locks a specific object — more granular
- **Reentrant**: same thread can re-acquire a lock it already holds`,
    codeBlocks: [
      {
        title: "Print Odd and Even using Two Threads",
        language: "java",
        code: `public class OddEvenPrinter {
    private static final Object lock = new Object();
    private static int number = 1;
    private static final int MAX = 20;

    public static void main(String[] args) {
        Thread oddThread = new Thread(() -> {
            synchronized (lock) {
                while (number <= MAX) {
                    if (number % 2 != 0) {
                        System.out.println("Odd:  " + number++);
                        lock.notify();
                    } else {
                        try { lock.wait(); }
                        catch (InterruptedException e) { Thread.currentThread().interrupt(); }
                    }
                }
                lock.notify(); // wake up the other thread to finish
            }
        });

        Thread evenThread = new Thread(() -> {
            synchronized (lock) {
                while (number <= MAX) {
                    if (number % 2 == 0) {
                        System.out.println("Even: " + number++);
                        lock.notify();
                    } else {
                        try { lock.wait(); }
                        catch (InterruptedException e) { Thread.currentThread().interrupt(); }
                    }
                }
                lock.notify();
            }
        });

        oddThread.start();
        evenThread.start();
    }
}`,
      },
      {
        title: "Runnable vs Callable",
        language: "java",
        code: `// Runnable — no return value, no checked exceptions
Runnable task = () -> System.out.println("Hello from Runnable");

// Callable — returns a value, can throw exceptions
Callable<Integer> callable = () -> {
    Thread.sleep(1000);
    return 42;
};

ExecutorService executor = Executors.newSingleThreadExecutor();
Future<Integer> future = executor.submit(callable);
int result = future.get(); // blocks until result is ready
executor.shutdown();`,
      },
    ],
    interviewTips: [
      "Know the thread lifecycle states cold (NEW, RUNNABLE, BLOCKED, WAITING, TERMINATED)",
      "wait() releases the lock, sleep() does NOT",
      "Always call wait/notify inside a synchronized block",
      "The Odd-Even printer is a very common Cloudera interview question",
    ],
  },
  {
    slug: "blocking-queue",
    title: "Blocking Queue (wait/notify)",
    category: "Java",
    icon: "🚧",
    keyConcepts: [
      "wait() releases lock, notify() wakes one thread",
      "notifyAll() wakes all waiting threads",
      "ArrayBlockingQueue / LinkedBlockingQueue",
      "Bounded buffer pattern",
    ],
    notes: `### Blocking Queue Concept
A **blocking queue** is a thread-safe queue that:
- **Blocks on put()** when the queue is full (producer waits)
- **Blocks on take()** when the queue is empty (consumer waits)

### Built-in Java Implementations
- \`ArrayBlockingQueue\` — fixed-size, backed by array
- \`LinkedBlockingQueue\` — optionally bounded, backed by linked nodes
- \`PriorityBlockingQueue\` — unbounded, elements sorted by priority
- \`SynchronousQueue\` — zero-capacity, handoff between threads

### wait/notify Mechanics
- \`wait()\` — releases the lock, puts thread in WAITING state until notified
- \`notify()\` — wakes one arbitrary waiting thread (it still needs to reacquire the lock)
- \`notifyAll()\` — wakes all waiting threads (they compete for the lock)
- **Must be called inside a synchronized block** on the same object
- Always use a **while loop** (not if) to re-check condition after waking — spurious wakeups!`,
    codeBlocks: [
      {
        title: "Blocking Queue using wait/notify",
        language: "java",
        code: `public class BlockingQueue<T> {
    private final Queue<T> queue = new LinkedList<>();
    private final int capacity;

    public BlockingQueue(int capacity) {
        this.capacity = capacity;
    }

    public synchronized void put(T item) throws InterruptedException {
        while (queue.size() == capacity) {
            wait(); // queue full — producer waits
        }
        queue.add(item);
        notifyAll(); // wake consumers
    }

    public synchronized T take() throws InterruptedException {
        while (queue.isEmpty()) {
            wait(); // queue empty — consumer waits
        }
        T item = queue.poll();
        notifyAll(); // wake producers
        return item;
    }

    public synchronized int size() {
        return queue.size();
    }
}`,
      },
    ],
    interviewTips: [
      "Use while (not if) around wait() — spurious wakeups can happen",
      "notifyAll() is safer than notify() — avoids missed signals",
      "wait() RELEASES the lock, sleep() does NOT",
      "This is a core Cloudera coding question — practice writing it from scratch",
    ],
  },
  {
    slug: "job-scheduler",
    title: "Job Scheduler in Java",
    category: "Java",
    icon: "📅",
    keyConcepts: [
      "ScheduledExecutorService",
      "PriorityQueue-based scheduling",
      "Timer vs ScheduledExecutorService",
      "Cron-style scheduling",
    ],
    notes: `### ScheduledExecutorService
The modern way to schedule tasks in Java:
- \`schedule(Runnable, delay, unit)\` — one-shot delayed execution
- \`scheduleAtFixedRate(Runnable, initialDelay, period, unit)\` — repeat at fixed intervals
- \`scheduleWithFixedDelay(Runnable, initialDelay, delay, unit)\` — fixed delay between end of one and start of next

### Timer vs ScheduledExecutorService
| Feature | Timer | ScheduledExecutorService |
|---------|-------|--------------------------|
| Thread pool | Single thread | Configurable pool |
| Exception handling | Task exception kills timer | Isolated per task |
| Precision | Less precise | More precise |
| Recommendation | Legacy, avoid | Preferred |

### Custom Job Scheduler
A common interview question: build a scheduler that accepts jobs with scheduled times and executes them.
- Use a **PriorityQueue** (min-heap) ordered by execution time
- A worker thread sleeps until the next job's scheduled time
- Use \`wait(timeout)\` to sleep precisely`,
    codeBlocks: [
      {
        title: "Custom Job Scheduler",
        language: "java",
        code: `public class JobScheduler {
    private final PriorityQueue<Job> queue;
    private final Object lock = new Object();

    public JobScheduler() {
        this.queue = new PriorityQueue<>(Comparator.comparingLong(j -> j.executeAt));
        Thread worker = new Thread(this::run);
        worker.setDaemon(true);
        worker.start();
    }

    public void schedule(Runnable task, long delayMs) {
        long executeAt = System.currentTimeMillis() + delayMs;
        synchronized (lock) {
            queue.offer(new Job(task, executeAt));
            lock.notify(); // wake worker to re-evaluate next job
        }
    }

    private void run() {
        while (true) {
            synchronized (lock) {
                try {
                    while (queue.isEmpty()) lock.wait();

                    long now = System.currentTimeMillis();
                    Job next = queue.peek();
                    if (next.executeAt <= now) {
                        queue.poll();
                        next.task.run();
                    } else {
                        lock.wait(next.executeAt - now);
                    }
                } catch (InterruptedException e) {
                    Thread.currentThread().interrupt();
                    return;
                }
            }
        }
    }

    record Job(Runnable task, long executeAt) {}
}`,
      },
      {
        title: "ScheduledExecutorService usage",
        language: "java",
        code: `ScheduledExecutorService scheduler = Executors.newScheduledThreadPool(2);

// One-shot after 5 seconds
scheduler.schedule(() -> System.out.println("One-shot!"), 5, TimeUnit.SECONDS);

// Repeat every 3 seconds (fixed rate)
scheduler.scheduleAtFixedRate(
    () -> System.out.println("Tick: " + LocalTime.now()),
    0, 3, TimeUnit.SECONDS
);

// Repeat with 2-second delay between executions
scheduler.scheduleWithFixedDelay(
    () -> System.out.println("Delayed tick"),
    0, 2, TimeUnit.SECONDS
);`,
      },
    ],
    interviewTips: [
      "Use PriorityQueue + wait(timeout) for custom scheduler",
      "Prefer ScheduledExecutorService over Timer in production",
      "fixedRate vs fixedDelay: rate measures from START, delay from END",
      "Worker thread should be daemon so JVM can exit",
    ],
  },
  {
    slug: "producer-consumer",
    title: "Producer-Consumer Pattern",
    category: "Java",
    icon: "🔄",
    keyConcepts: [
      "Bounded buffer",
      "wait/notify version",
      "BlockingQueue version",
      "Multiple producers/consumers",
    ],
    notes: `### The Pattern
Producers generate data and put it into a shared buffer. Consumers take data from the buffer and process it. The buffer has a fixed capacity.

**Problems to solve:**
1. Producer must wait if buffer is full
2. Consumer must wait if buffer is empty
3. Thread safety — no data corruption

### Two Implementations

**1. wait/notify** — low-level, educational, shows you understand mechanics
**2. BlockingQueue** — production-ready, concise, less error-prone

The BlockingQueue version is preferred in real code but interviewers want to see you can implement the wait/notify version.`,
    codeBlocks: [
      {
        title: "Producer-Consumer with wait/notify",
        language: "java",
        code: `public class ProducerConsumer {
    private static final int CAPACITY = 5;
    private final Queue<Integer> buffer = new LinkedList<>();
    private final Object lock = new Object();

    public void produce() throws InterruptedException {
        int value = 0;
        while (true) {
            synchronized (lock) {
                while (buffer.size() == CAPACITY) {
                    lock.wait();
                }
                buffer.add(value);
                System.out.println("Produced: " + value++);
                lock.notifyAll();
            }
            Thread.sleep(100);
        }
    }

    public void consume() throws InterruptedException {
        while (true) {
            synchronized (lock) {
                while (buffer.isEmpty()) {
                    lock.wait();
                }
                int value = buffer.poll();
                System.out.println("Consumed: " + value);
                lock.notifyAll();
            }
            Thread.sleep(200);
        }
    }

    public static void main(String[] args) {
        ProducerConsumer pc = new ProducerConsumer();
        new Thread(() -> { try { pc.produce(); } catch (InterruptedException e) {} }).start();
        new Thread(() -> { try { pc.consume(); } catch (InterruptedException e) {} }).start();
    }
}`,
      },
      {
        title: "Producer-Consumer with BlockingQueue",
        language: "java",
        code: `public class ProducerConsumerBQ {
    private final BlockingQueue<Integer> queue = new ArrayBlockingQueue<>(5);

    public void produce() throws InterruptedException {
        int value = 0;
        while (true) {
            queue.put(value); // blocks if full
            System.out.println("Produced: " + value++);
            Thread.sleep(100);
        }
    }

    public void consume() throws InterruptedException {
        while (true) {
            int value = queue.take(); // blocks if empty
            System.out.println("Consumed: " + value);
            Thread.sleep(200);
        }
    }
}`,
      },
    ],
    interviewTips: [
      "Write the wait/notify version first, then mention BlockingQueue as the cleaner alternative",
      "Always use while loops around wait(), never if",
      "Use notifyAll() — notify() can cause missed wakeups with multiple producers/consumers",
      "Know that BlockingQueue.put() and take() handle all synchronization internally",
    ],
  },
  {
    slug: "thread-local",
    title: "ThreadLocal in Java",
    category: "Java",
    icon: "📌",
    keyConcepts: [
      "Per-thread isolated storage",
      "ThreadLocalMap inside each Thread",
      "Use cases: SimpleDateFormat, DB connections, user context",
      "Memory leak with thread pools",
      "InheritableThreadLocal",
    ],
    notes: `### What is ThreadLocal?
\`ThreadLocal<T>\` provides **per-thread isolated variables**. Each thread that accesses a ThreadLocal gets its own independent copy.

### How It Works Internally
- Each \`Thread\` object has a \`ThreadLocal.ThreadLocalMap\` field
- The map's keys are \`ThreadLocal\` instances (as WeakReferences)
- The map's values are the actual stored objects
- \`get()\` looks up the current thread's map → finds entry for this ThreadLocal

### Common Use Cases
1. **SimpleDateFormat** — not thread-safe, use ThreadLocal to give each thread its own instance
2. **Database connections** — per-thread connection in a transaction
3. **User context / request context** — store user info per request thread in web servers
4. **Transaction ID / Trace ID** — logging context

### Memory Leak Warning
In thread pools (e.g., Tomcat), threads are reused. If you set a ThreadLocal but never remove it:
- The value stays in the thread's map forever
- Can cause ClassLoader leaks in web apps
- **Always call \`threadLocal.remove()\` in a finally block**

### InheritableThreadLocal
Child threads inherit values from parent thread's InheritableThreadLocal. Useful for propagating context (e.g., trace IDs) to child threads.`,
    codeBlocks: [
      {
        title: "ThreadLocal usage",
        language: "java",
        code: `public class UserContext {
    private static final ThreadLocal<String> currentUser = new ThreadLocal<>();

    public static void set(String user) {
        currentUser.set(user);
    }

    public static String get() {
        return currentUser.get();
    }

    public static void clear() {
        currentUser.remove(); // IMPORTANT: prevent memory leaks
    }
}

// Usage in a web filter
public void doFilter(Request req, Response res, FilterChain chain) {
    try {
        UserContext.set(req.getHeader("X-User-Id"));
        chain.doFilter(req, res);
    } finally {
        UserContext.clear(); // always clean up
    }
}`,
      },
      {
        title: "ThreadLocal for SimpleDateFormat",
        language: "java",
        code: `// SimpleDateFormat is NOT thread-safe — use ThreadLocal
private static final ThreadLocal<SimpleDateFormat> dateFormat =
    ThreadLocal.withInitial(() -> new SimpleDateFormat("yyyy-MM-dd"));

public static String formatDate(Date date) {
    return dateFormat.get().format(date); // each thread gets its own instance
}`,
      },
    ],
    interviewTips: [
      "Key point: ThreadLocal gives each thread its own copy of a variable",
      "Internal: Thread has a ThreadLocalMap with WeakReference keys",
      "ALWAYS remove() in finally blocks when using thread pools",
      "Classic use cases: SimpleDateFormat, user context, trace IDs",
    ],
  },
  {
    slug: "hashtable-vs-chm",
    title: "HashTable vs ConcurrentHashMap",
    category: "Java",
    icon: "🔐",
    keyConcepts: [
      "HashTable: synchronized on every method",
      "ConcurrentHashMap: segment-level / CAS locking",
      "Null keys/values",
      "Fail-safe vs fail-fast iterators",
    ],
    notes: `### HashTable
- **Every method is synchronized** — locks the entire table
- **No null keys or values** allowed
- **Fail-fast iterator** — throws ConcurrentModificationException
- **Legacy class** (Java 1.0) — avoid in new code
- Performance bottleneck: all threads contend for one lock

### ConcurrentHashMap
- Uses **fine-grained locking** (not the whole table)
  - Java 7: **Segment-based** — table divided into 16 segments, each with its own lock
  - Java 8+: **Node-level CAS + synchronized** — lock individual bins (buckets), use CAS for updates
- **No null keys or values** (same as HashTable)
- **Weakly consistent iterator** — never throws CME, may not reflect latest updates
- **Much better concurrency** — multiple threads can read/write simultaneously

### How ConcurrentHashMap Works (Java 8+)
\`\`\`
Bucket 0: [Node] → [Node] → [Node]     ← synchronized on head node
Bucket 1: [TreeNode] → ...               ← treeified if > 8 nodes
Bucket 2: (empty)
Bucket 3: [Node]                         ← CAS for simple insert
...
\`\`\`

1. **Read operations** (\`get\`): NO locking, use volatile reads
2. **Write operations** (\`put\`): CAS on empty bucket; synchronized on head node if occupied
3. **Treeification**: if a bucket has > 8 entries (and table size ≥ 64), convert to red-black tree for O(log n) lookup

### Key Differences

| Feature | HashTable | ConcurrentHashMap |
|---------|-----------|-------------------|
| Locking | Whole table | Per-bucket (CAS + sync) |
| Null key/value | Not allowed | Not allowed |
| Performance | Poor (single lock) | Excellent (fine-grained) |
| Iterator | Fail-fast | Weakly consistent |
| Since | Java 1.0 | Java 1.5 |
| Use in new code | No | Yes |

### Also: Collections.synchronizedMap()
Wraps any Map with synchronized methods. Same performance problem as HashTable (one lock). Prefer ConcurrentHashMap.`,
    codeBlocks: [
      {
        title: "ConcurrentHashMap operations",
        language: "java",
        code: `ConcurrentHashMap<String, Integer> map = new ConcurrentHashMap<>();

// Atomic compound operations (Java 8+)
map.putIfAbsent("key", 0);
map.compute("key", (k, v) -> v == null ? 1 : v + 1);
map.merge("key", 1, Integer::sum); // atomic increment

// Safe iteration — no ConcurrentModificationException
for (Map.Entry<String, Integer> entry : map.entrySet()) {
    // weakly consistent — may not see concurrent modifications
    System.out.println(entry.getKey() + " = " + entry.getValue());
}

// Bulk operations (Java 8+)
map.forEach(2, (k, v) -> System.out.println(k + "=" + v)); // parallel with threshold 2
long sum = map.reduceValues(2, Long::sum);`,
      },
    ],
    interviewTips: [
      "HashTable locks the entire table; ConcurrentHashMap locks individual buckets",
      "Java 8 CHM uses CAS for empty buckets, synchronized on head node for occupied ones",
      "Neither allows null keys or values (unlike HashMap which allows one null key)",
      "This is a very frequent Cloudera coding round question",
    ],
  },
  {
    slug: "executor-service",
    title: "ExecutorService & Thread Pools",
    category: "Java",
    icon: "🏊",
    keyConcepts: [
      "ThreadPoolExecutor parameters",
      "Fixed, Cached, Scheduled, Single pools",
      "Future and CompletableFuture",
      "Rejection policies",
    ],
    notes: `### Why Thread Pools?
Creating a new Thread per task is expensive (OS-level thread creation). Thread pools reuse a fixed number of threads.

### ThreadPoolExecutor Parameters
\`\`\`java
new ThreadPoolExecutor(
    corePoolSize,     // threads kept alive even when idle
    maximumPoolSize,  // max threads allowed
    keepAliveTime,    // idle time before extra threads terminate
    timeUnit,
    workQueue,        // queue for pending tasks
    threadFactory,    // custom thread creation
    rejectionHandler  // what to do when pool + queue are full
)
\`\`\`

### Pre-built Pools
- \`Executors.newFixedThreadPool(n)\` — exactly n threads, unbounded queue
- \`Executors.newCachedThreadPool()\` — 0 core, Integer.MAX_VALUE max, SynchronousQueue
- \`Executors.newSingleThreadExecutor()\` — 1 thread, guarantees ordering
- \`Executors.newScheduledThreadPool(n)\` — for delayed/periodic tasks

### Rejection Policies (when queue is full)
1. **AbortPolicy** (default) — throws RejectedExecutionException
2. **CallerRunsPolicy** — caller thread runs the task (backpressure)
3. **DiscardPolicy** — silently drops the task
4. **DiscardOldestPolicy** — drops oldest queued task, retries

### Future vs CompletableFuture
- \`Future\` — blocking \`get()\`, no chaining, limited
- \`CompletableFuture\` — non-blocking, composable, supports \`thenApply\`, \`thenCombine\`, \`exceptionally\``,
    codeBlocks: [
      {
        title: "ExecutorService patterns",
        language: "java",
        code: `// Fixed thread pool
ExecutorService pool = Executors.newFixedThreadPool(4);

// Submit tasks
Future<String> future = pool.submit(() -> {
    Thread.sleep(1000);
    return "Result";
});
String result = future.get(); // blocks until done

// CompletableFuture — non-blocking composition
CompletableFuture.supplyAsync(() -> fetchUser(id), pool)
    .thenApply(user -> enrichUser(user))
    .thenAccept(user -> saveUser(user))
    .exceptionally(ex -> { log.error("Failed", ex); return null; });

// Shutdown gracefully
pool.shutdown();
if (!pool.awaitTermination(60, TimeUnit.SECONDS)) {
    pool.shutdownNow();
}`,
      },
      {
        title: "Custom ThreadPoolExecutor",
        language: "java",
        code: `ThreadPoolExecutor executor = new ThreadPoolExecutor(
    4,                              // core pool size
    8,                              // max pool size
    60L, TimeUnit.SECONDS,          // keep-alive for idle threads
    new ArrayBlockingQueue<>(100),  // bounded queue
    new ThreadPoolExecutor.CallerRunsPolicy() // backpressure
);

// Monitor pool
System.out.println("Active: " + executor.getActiveCount());
System.out.println("Queued: " + executor.getQueue().size());
System.out.println("Completed: " + executor.getCompletedTaskCount());`,
      },
    ],
    interviewTips: [
      "Know all 7 ThreadPoolExecutor constructor parameters",
      "Fixed pool for predictable load; Cached for short-lived burst tasks",
      "CallerRunsPolicy provides natural backpressure",
      "CompletableFuture enables non-blocking async chains",
    ],
  },
  {
    slug: "java-oop",
    title: "Overloading vs Overriding",
    category: "Java",
    icon: "🎭",
    keyConcepts: [
      "Overloading: same name, different parameters (compile-time)",
      "Overriding: same signature in subclass (runtime)",
      "Covariant return types",
      "Dynamic dispatch",
    ],
    notes: `### Method Overloading (Compile-time Polymorphism)
- Same method name, **different parameter list** (number, type, or order)
- Resolved at **compile time** based on reference type
- Can have different return types (but not used for resolution)
- Can change access modifiers freely
- Can be in the same class or subclass

### Method Overriding (Runtime Polymorphism)
- Same method signature (name + parameters) in a **subclass**
- Resolved at **runtime** based on actual object type (**dynamic dispatch**)
- Return type must be same or **covariant** (subtype)
- Access modifier must be **same or wider** (private → protected → public)
- Cannot override: \`static\`, \`final\`, \`private\` methods
- Use \`@Override\` annotation to catch mistakes at compile time

### Dynamic Dispatch
When you call a method on a superclass reference pointing to a subclass object, Java calls the **overridden** version at runtime:
\`\`\`
Animal a = new Dog();
a.speak(); // calls Dog.speak(), not Animal.speak()
\`\`\`
The JVM uses the **vtable** (virtual method table) to look up the correct method at runtime.

### Covariant Return Types
An overriding method can return a subtype of the original return type:
\`\`\`java
class Animal { Animal create() { return new Animal(); } }
class Dog extends Animal { Dog create() { return new Dog(); } } // OK: Dog is subtype of Animal
\`\`\``,
    codeBlocks: [
      {
        title: "Overloading vs Overriding",
        language: "java",
        code: `class Animal {
    // Overloaded methods (different params)
    void speak() { System.out.println("..."); }
    void speak(int times) { for (int i = 0; i < times; i++) speak(); }
    void speak(String sound) { System.out.println(sound); }

    Animal create() { return new Animal(); }
}

class Dog extends Animal {
    @Override
    void speak() { System.out.println("Woof!"); } // overriding

    @Override
    Dog create() { return new Dog(); } // covariant return type
}

// Dynamic dispatch demo
Animal a = new Dog();
a.speak();       // prints "Woof!" — runtime dispatch to Dog.speak()
a.speak(3);      // prints "Woof!" 3 times — overloaded method in Animal calls speak()
a.speak("Bark"); // prints "Bark" — overloaded, resolved at compile time`,
      },
    ],
    interviewTips: [
      "Overloading = compile-time (same name, different params); Overriding = runtime (same signature, subclass)",
      "Dynamic dispatch: method called depends on actual object, not reference type",
      "Overriding rules: wider access, covariant return, cannot override static/final/private",
      "Static methods are hidden, not overridden",
    ],
  },

  // ─── DATA STRUCTURES ───────────────────────────────────
  {
    slug: "lru-cache",
    title: "LRU Cache",
    category: "DS",
    icon: "📦",
    keyConcepts: [
      "Least Recently Used eviction",
      "O(1) get and put",
      "HashMap + Doubly Linked List",
      "LinkedHashMap shortcut",
    ],
    notes: `### LRU Cache
An LRU cache evicts the **least recently used** entry when the cache is full.

**Requirements:**
- \`get(key)\` → returns value, marks as most recently used. O(1)
- \`put(key, value)\` → inserts/updates. If full, evicts LRU entry. O(1)

### Approach 1: LinkedHashMap (Java shortcut)
Java's \`LinkedHashMap\` maintains insertion order (or access order with a flag). Override \`removeEldestEntry\` to auto-evict.

### Approach 2: HashMap + Doubly Linked List (manual)
- **HashMap<Key, Node>** for O(1) lookup
- **Doubly Linked List** for O(1) removal and insertion at head/tail
- Head = most recently used, Tail = least recently used
- On get: move node to head
- On put: add to head; if full, remove tail`,
    codeBlocks: [
      {
        title: "LRU Cache — LinkedHashMap approach",
        language: "java",
        code: `class LRUCache<K, V> extends LinkedHashMap<K, V> {
    private final int capacity;

    public LRUCache(int capacity) {
        super(capacity, 0.75f, true); // true = access-order
        this.capacity = capacity;
    }

    @Override
    protected boolean removeEldestEntry(Map.Entry<K, V> eldest) {
        return size() > capacity;
    }
}`,
      },
      {
        title: "LRU Cache — HashMap + Doubly Linked List",
        language: "java",
        code: `class LRUCache {
    private final int capacity;
    private final Map<Integer, Node> map;
    private final Node head, tail; // sentinel nodes

    static class Node {
        int key, value;
        Node prev, next;
        Node(int k, int v) { key = k; value = v; }
    }

    public LRUCache(int capacity) {
        this.capacity = capacity;
        this.map = new HashMap<>();
        head = new Node(0, 0);
        tail = new Node(0, 0);
        head.next = tail;
        tail.prev = head;
    }

    public int get(int key) {
        if (!map.containsKey(key)) return -1;
        Node node = map.get(key);
        remove(node);
        addToHead(node);
        return node.value;
    }

    public void put(int key, int value) {
        if (map.containsKey(key)) {
            Node node = map.get(key);
            node.value = value;
            remove(node);
            addToHead(node);
        } else {
            if (map.size() == capacity) {
                Node lru = tail.prev;
                remove(lru);
                map.remove(lru.key);
            }
            Node node = new Node(key, value);
            map.put(key, node);
            addToHead(node);
        }
    }

    private void addToHead(Node node) {
        node.next = head.next;
        node.prev = head;
        head.next.prev = node;
        head.next = node;
    }

    private void remove(Node node) {
        node.prev.next = node.next;
        node.next.prev = node.prev;
    }
}`,
      },
    ],
    interviewTips: [
      "Mention BOTH approaches — LinkedHashMap shortcut + manual implementation",
      "Manual: sentinel head/tail nodes simplify edge cases (no null checks)",
      "This is the #1 most-asked Cloudera DS question",
      "Know that LinkedHashMap(cap, 0.75f, true) enables access-order mode",
    ],
  },
  {
    slug: "lfu-cache",
    title: "LFU Cache",
    category: "DS",
    icon: "📊",
    keyConcepts: [
      "Least Frequently Used eviction",
      "O(1) get and put",
      "Two HashMaps + frequency-keyed DLL buckets",
      "minFreq tracker",
    ],
    notes: `### LFU Cache
An LFU cache evicts the **least frequently used** entry. Ties broken by LRU (least recently used among same frequency).

**Data Structures:**
1. \`Map<Key, Node>\` — O(1) key lookup
2. \`Map<Freq, DoublyLinkedList>\` — each frequency has its own LRU list
3. \`int minFreq\` — tracks the lowest frequency for O(1) eviction

**Operations:**
- \`get(key)\`: look up node, increment its frequency, move to new frequency list
- \`put(key, value)\`: if exists, update + increment freq. If new and full, evict from minFreq list's tail. Add with freq=1, set minFreq=1.`,
    codeBlocks: [
      {
        title: "LFU Cache Implementation",
        language: "java",
        code: `class LFUCache {
    private final int capacity;
    private int minFreq;
    private final Map<Integer, Node> keyMap;
    private final Map<Integer, DLinkedList> freqMap;

    static class Node {
        int key, value, freq;
        Node prev, next;
        Node(int k, int v) { key = k; value = v; freq = 1; }
    }

    static class DLinkedList {
        Node head, tail;
        int size;
        DLinkedList() {
            head = new Node(0, 0);
            tail = new Node(0, 0);
            head.next = tail;
            tail.prev = head;
        }
        void addFirst(Node node) {
            node.next = head.next;
            node.prev = head;
            head.next.prev = node;
            head.next = node;
            size++;
        }
        Node removeLast() {
            Node last = tail.prev;
            remove(last);
            return last;
        }
        void remove(Node node) {
            node.prev.next = node.next;
            node.next.prev = node.prev;
            size--;
        }
    }

    public LFUCache(int capacity) {
        this.capacity = capacity;
        this.minFreq = 0;
        this.keyMap = new HashMap<>();
        this.freqMap = new HashMap<>();
    }

    public int get(int key) {
        if (!keyMap.containsKey(key)) return -1;
        Node node = keyMap.get(key);
        updateFreq(node);
        return node.value;
    }

    public void put(int key, int value) {
        if (capacity == 0) return;
        if (keyMap.containsKey(key)) {
            Node node = keyMap.get(key);
            node.value = value;
            updateFreq(node);
        } else {
            if (keyMap.size() == capacity) {
                DLinkedList minList = freqMap.get(minFreq);
                Node evict = minList.removeLast();
                keyMap.remove(evict.key);
            }
            Node node = new Node(key, value);
            keyMap.put(key, node);
            freqMap.computeIfAbsent(1, k -> new DLinkedList()).addFirst(node);
            minFreq = 1;
        }
    }

    private void updateFreq(Node node) {
        int oldFreq = node.freq;
        DLinkedList oldList = freqMap.get(oldFreq);
        oldList.remove(node);
        if (oldFreq == minFreq && oldList.size == 0) minFreq++;
        node.freq++;
        freqMap.computeIfAbsent(node.freq, k -> new DLinkedList()).addFirst(node);
    }
}`,
      },
    ],
    interviewTips: [
      "LFU = frequency-based (vs LRU = recency-based). Ties broken by LRU.",
      "Three structures: keyMap, freqMap, minFreq integer",
      "O(1) eviction: just remove tail from freqMap.get(minFreq)",
      "When a new key is added, minFreq resets to 1",
    ],
  },
  {
    slug: "hashmap-impl",
    title: "Implement a HashMap",
    category: "DS",
    icon: "🗂️",
    keyConcepts: [
      "Array of buckets (linked list / tree)",
      "hashCode() and index calculation",
      "Load factor and resize",
      "Collision handling: chaining vs open addressing",
      "Java 8: treeify at 8 nodes",
    ],
    notes: `### HashMap Internals

**Structure:** Array of buckets. Each bucket is a linked list (or red-black tree in Java 8+ when > 8 nodes).

**Index calculation:**
\`\`\`
int hash = key.hashCode();
int index = hash & (table.length - 1);  // table length is always power of 2
\`\`\`

**Load factor:** default 0.75. When size > capacity * loadFactor, resize (double array, rehash all entries).

**Collision handling:**
1. **Separate chaining** (Java's approach) — linked list at each bucket
2. **Open addressing** — probe for next empty slot (linear, quadratic, double hashing)

**Java 8 Treeification:** If a bucket has > 8 entries (and table ≥ 64), convert linked list to red-black tree → O(log n) instead of O(n).

### Storing Custom Objects in HashMap
For a custom object to work as a HashMap key:
1. Override \`hashCode()\` — equal objects MUST have equal hash codes
2. Override \`equals()\` — defines logical equality
3. Make the key immutable (or at least the fields used in hashCode/equals)

**Contract:** If \`a.equals(b)\`, then \`a.hashCode() == b.hashCode()\`. The reverse is NOT required.

### Does HashMap maintain insertion order?
**No.** HashMap does not guarantee any order. Use:
- \`LinkedHashMap\` for insertion order (or access order)
- \`TreeMap\` for sorted key order`,
    codeBlocks: [
      {
        title: "Simple HashMap Implementation",
        language: "java",
        code: `public class MyHashMap<K, V> {
    private static final int DEFAULT_CAPACITY = 16;
    private static final float LOAD_FACTOR = 0.75f;

    private Node<K, V>[] table;
    private int size;

    static class Node<K, V> {
        final int hash;
        final K key;
        V value;
        Node<K, V> next;
        Node(int hash, K key, V value, Node<K, V> next) {
            this.hash = hash; this.key = key;
            this.value = value; this.next = next;
        }
    }

    @SuppressWarnings("unchecked")
    public MyHashMap() {
        table = new Node[DEFAULT_CAPACITY];
    }

    private int indexOf(int hash) {
        return hash & (table.length - 1);
    }

    public V get(K key) {
        int hash = key == null ? 0 : key.hashCode();
        int idx = indexOf(hash);
        for (Node<K, V> n = table[idx]; n != null; n = n.next) {
            if (n.hash == hash && (n.key == key || (key != null && key.equals(n.key))))
                return n.value;
        }
        return null;
    }

    public void put(K key, V value) {
        int hash = key == null ? 0 : key.hashCode();
        int idx = indexOf(hash);
        for (Node<K, V> n = table[idx]; n != null; n = n.next) {
            if (n.hash == hash && (n.key == key || (key != null && key.equals(n.key)))) {
                n.value = value;
                return;
            }
        }
        table[idx] = new Node<>(hash, key, value, table[idx]);
        if (++size > table.length * LOAD_FACTOR) resize();
    }

    @SuppressWarnings("unchecked")
    private void resize() {
        Node<K, V>[] oldTable = table;
        table = new Node[oldTable.length * 2];
        size = 0;
        for (Node<K, V> head : oldTable) {
            for (Node<K, V> n = head; n != null; n = n.next) {
                put(n.key, n.value);
            }
        }
    }
}`,
      },
      {
        title: "Custom object as HashMap key",
        language: "java",
        code: `public class Employee {
    private final int id;
    private final String name;

    public Employee(int id, String name) {
        this.id = id;
        this.name = name;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Employee e)) return false;
        return id == e.id && Objects.equals(name, e.name);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id, name);
    }
}

// Now safe to use as key:
Map<Employee, String> map = new HashMap<>();
map.put(new Employee(1, "Alice"), "Engineering");
map.get(new Employee(1, "Alice")); // returns "Engineering"`,
      },
    ],
    interviewTips: [
      "Know the index formula: hash & (length - 1). Table size is always power of 2.",
      "hashCode/equals contract: equal objects MUST have equal hash codes",
      "Java 8 treeifies at TREEIFY_THRESHOLD=8, untreeifies at 6",
      "HashMap does NOT maintain insertion order — use LinkedHashMap",
    ],
  },
  {
    slug: "trie",
    title: "Trie Data Structure",
    category: "DS",
    icon: "🌳",
    keyConcepts: [
      "Prefix tree",
      "TrieNode with children array/map",
      "insert / search / startsWith",
      "Word frequency ranking",
      "Autocomplete",
    ],
    notes: `### What is a Trie?
A **Trie** (prefix tree) is a tree data structure for efficient string operations:
- **Insert:** O(L) where L = word length
- **Search:** O(L)
- **Prefix search (startsWith):** O(L)
- **Space:** Can be large, but shared prefixes save space

### Structure
Each node has:
- An array/map of children (one per character)
- A boolean \`isEnd\` marking end of a valid word
- Optionally: a count for frequency tracking

### Use Cases
1. **Autocomplete** — find all words with a given prefix
2. **Spell checker** — check if word exists
3. **Word frequency ranking** — store counts, traverse to rank
4. **IP routing** — longest prefix match
5. **Word games** — Boggle, Scrabble

### Word Frequency with Trie
For the interview question "Given a paragraph, calculate word frequency and rank words":
1. Split paragraph into words
2. Insert each word into Trie, incrementing count at end node
3. Traverse Trie to collect all (word, count) pairs
4. Sort by count descending → ranked frequency`,
    codeBlocks: [
      {
        title: "Trie Implementation",
        language: "java",
        code: `class Trie {
    private final TrieNode root = new TrieNode();

    static class TrieNode {
        TrieNode[] children = new TrieNode[26];
        boolean isEnd;
        int count; // for frequency tracking
    }

    public void insert(String word) {
        TrieNode node = root;
        for (char c : word.toCharArray()) {
            int idx = c - 'a';
            if (node.children[idx] == null)
                node.children[idx] = new TrieNode();
            node = node.children[idx];
        }
        node.isEnd = true;
        node.count++;
    }

    public boolean search(String word) {
        TrieNode node = find(word);
        return node != null && node.isEnd;
    }

    public boolean startsWith(String prefix) {
        return find(prefix) != null;
    }

    private TrieNode find(String str) {
        TrieNode node = root;
        for (char c : str.toCharArray()) {
            int idx = c - 'a';
            if (node.children[idx] == null) return null;
            node = node.children[idx];
        }
        return node;
    }

    // Collect all words with frequencies
    public List<Map.Entry<String, Integer>> getAllWords() {
        List<Map.Entry<String, Integer>> result = new ArrayList<>();
        dfs(root, new StringBuilder(), result);
        result.sort((a, b) -> b.getValue() - a.getValue()); // rank by frequency
        return result;
    }

    private void dfs(TrieNode node, StringBuilder sb,
                     List<Map.Entry<String, Integer>> result) {
        if (node.isEnd) result.add(Map.entry(sb.toString(), node.count));
        for (int i = 0; i < 26; i++) {
            if (node.children[i] != null) {
                sb.append((char) ('a' + i));
                dfs(node.children[i], sb, result);
                sb.deleteCharAt(sb.length() - 1);
            }
        }
    }
}`,
      },
      {
        title: "Word frequency from paragraph",
        language: "java",
        code: `// Using HashMap (simpler approach for the interview)
public Map<String, Integer> wordFrequency(String paragraph) {
    String[] words = paragraph.toLowerCase().replaceAll("[^a-z ]", "").split("\\\\s+");
    Map<String, Integer> freq = new HashMap<>();
    for (String w : words) freq.merge(w, 1, Integer::sum);
    return freq;
}

// Rank by frequency
public List<String> rankByFrequency(Map<String, Integer> freq) {
    return freq.entrySet().stream()
        .sorted(Map.Entry.<String, Integer>comparingByValue().reversed())
        .map(Map.Entry::getKey)
        .collect(Collectors.toList());
}`,
      },
    ],
    interviewTips: [
      "Trie gives O(L) operations vs O(N*L) for brute force search",
      "For word frequency, HashMap is simpler but Trie also works and shows depth",
      "Mention autocomplete as the primary Trie use case",
      "Remove duplicates without aux DS: sort in-place + compare adjacent",
    ],
  },
  {
    slug: "java-memory-model",
    title: "Java Memory Model (JMM)",
    category: "Java",
    icon: "🧠",
    keyConcepts: [
      "Heap vs Stack vs Metaspace",
      "volatile keyword",
      "happens-before relationship",
      "Instruction reordering",
      "Thread vs Process memory",
    ],
    notes: `### Memory Areas

**Stack** (per thread):
- Method frames, local variables, references
- Fast allocation/deallocation (LIFO)
- Size: -Xss (default ~512KB–1MB per thread)

**Heap** (shared):
- Objects and arrays
- Managed by Garbage Collector
- Divided into: Young Gen (Eden + Survivor) and Old Gen
- Size: -Xms (initial), -Xmx (max)

**Metaspace** (off-heap, since Java 8):
- Class metadata, method bytecode
- Replaced PermGen (which had fixed size)
- Grows dynamically, limited by -XX:MaxMetaspaceSize

### Java Memory Model (JMM)
The JMM defines rules for how threads interact through memory:

**Problem:** Each thread can cache variables in CPU registers/caches. Without JMM rules, one thread might not see another thread's writes.

**volatile:**
- Guarantees **visibility** — writes are immediately visible to all threads
- Prevents **instruction reordering** around volatile accesses
- Does NOT provide atomicity for compound operations (i++ is NOT atomic even with volatile)
- Use when: flag variables, double-checked locking (DCL) singleton

**happens-before relationship:**
A guarantee that memory writes by one action are visible to another action:
1. **Program order** — within a thread, each action happens-before the next
2. **Monitor lock** — unlock happens-before subsequent lock
3. **volatile** — write happens-before subsequent read
4. **Thread start** — \`start()\` call happens-before any action in the started thread
5. **Thread join** — all actions in a thread happen-before \`join()\` returns

**Instruction Reordering:**
The JVM/CPU may reorder instructions for performance as long as single-threaded semantics are preserved. This can break multi-threaded code:
\`\`\`java
// Thread 1:       // Thread 2:
x = 1;             if (ready)
ready = true;          print(x); // might print 0 without volatile!
\`\`\`
Making \`ready\` volatile prevents this reordering.`,
    codeBlocks: [
      {
        title: "Volatile and visibility",
        language: "java",
        code: `// Without volatile, the reader thread might loop forever
// because it caches 'running' in a register
class VisibilityDemo {
    private volatile boolean running = true; // volatile ensures visibility

    public void stop() { running = false; }

    public void run() {
        while (running) {
            // do work
        }
        System.out.println("Stopped!");
    }
}

// Double-Checked Locking Singleton (volatile required!)
class Singleton {
    private static volatile Singleton instance;

    public static Singleton getInstance() {
        if (instance == null) {
            synchronized (Singleton.class) {
                if (instance == null) {
                    instance = new Singleton(); // volatile prevents partial construction
                }
            }
        }
        return instance;
    }
}`,
      },
    ],
    interviewTips: [
      "Stack = per-thread (local vars), Heap = shared (objects), Metaspace = class metadata",
      "volatile provides visibility + ordering, NOT atomicity",
      "happens-before is the foundation of JMM — know the 5 rules",
      "DCL singleton requires volatile to prevent seeing partially constructed object",
    ],
  },
  {
    slug: "gc-tuning",
    title: "Garbage Collection & Tuning",
    category: "Java",
    icon: "🗑️",
    keyConcepts: [
      "Generational GC: Young Gen → Old Gen",
      "G1GC (default since Java 9)",
      "ZGC (low latency)",
      "Key flags: -Xmx, -Xms, -XX:+UseG1GC",
      "GC log analysis",
    ],
    notes: `### Generational Hypothesis
Most objects die young. So the heap is divided:
- **Young Generation** (Eden + S0, S1 survivor spaces) — short-lived objects
  - Minor GC (fast, frequent) collects here
- **Old Generation** — long-lived objects promoted from Young Gen
  - Major GC / Full GC (slow, infrequent) collects here

### GC Algorithms

**Serial GC** (-XX:+UseSerialGC)
- Single-threaded, stop-the-world. Good for small heaps / single-core.

**Parallel GC** (-XX:+UseParallelGC)
- Multi-threaded young + old gen collection. Throughput-oriented.

**G1GC** (-XX:+UseG1GC) — Default since Java 9
- Divides heap into equal-sized regions (not fixed young/old)
- Collects regions with most garbage first ("Garbage First")
- Pause time target: -XX:MaxGCPauseMillis=200 (default)
- Good balance of throughput and latency

**ZGC** (-XX:+UseZGC)
- Ultra-low latency: < 1ms pauses regardless of heap size
- Concurrent — almost no stop-the-world pauses
- Good for large heaps (multi-TB)
- Production-ready since Java 15

### Key Tuning Flags
\`\`\`
-Xms512m              # Initial heap size
-Xmx4g                # Maximum heap size
-XX:+UseG1GC          # Use G1 collector
-XX:MaxGCPauseMillis=100  # Target pause time for G1
-XX:+PrintGCDetails   # (Java 8) Print GC details
-Xlog:gc*             # (Java 9+) GC logging
-XX:NewRatio=2        # Old:Young ratio (2 means Old is 2x Young)
-XX:SurvivorRatio=8   # Eden:Survivor ratio
\`\`\`

### GC Log Analysis
Look for:
1. **GC frequency** — too frequent Minor GCs? Increase Young Gen
2. **Pause times** — long pauses? Switch to G1/ZGC, reduce heap
3. **Full GC** — if happening often, you have a memory issue
4. **Promotion rate** — objects moving to Old Gen too fast? Increase survivor space`,
    codeBlocks: [
      {
        title: "GC tuning example",
        language: "bash",
        code: `# Production JVM settings example
java -Xms2g -Xmx2g \\
     -XX:+UseG1GC \\
     -XX:MaxGCPauseMillis=100 \\
     -XX:+ParallelRefProcEnabled \\
     -Xlog:gc*:file=gc.log:time,uptime,level,tags \\
     -jar myapp.jar

# Analyze GC logs
# Look for: [GC pause (G1 Evacuation Pause) (young) 512M->128M(2048M), 0.015 secs]
# This means: Young GC, freed 384MB, took 15ms`,
      },
    ],
    interviewTips: [
      "Know the generational model: Eden → Survivor → Old Gen",
      "G1GC is the default; ZGC for ultra-low latency",
      "Key flags: -Xmx, -Xms, -XX:MaxGCPauseMillis",
      "Full GC is bad — often means memory leak or undersized heap",
    ],
  },
];

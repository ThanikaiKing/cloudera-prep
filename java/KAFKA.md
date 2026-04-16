# Kafka Producer & Consumer — Complete Guide

## Quick Start

```bash
cd java
mvn spring-boot:run
```

The app starts an **embedded Kafka broker** (in-memory, no Docker/install needed) and a Spring Boot web server on `http://localhost:8080`.

### Try It Out

```bash
# 1. Publish a single order
curl -X POST http://localhost:8080/api/orders \
  -H "Content-Type: application/json" \
  -d '{"product": "Laptop", "quantity": 2, "price": 999.99}'

# 2. Publish 10 orders at once (observe partitioning in logs)
curl -X POST "http://localhost:8080/api/orders/bulk?count=10"

# 3. Send a simple string notification
curl -X POST "http://localhost:8080/api/notify?msg=Hello+Kafka"
```

Watch the console — you'll see producer logs (`▶`) followed by consumer logs (`◀`, `📊`, `🔔`).

---

## What Is Kafka?

Apache Kafka is a **distributed event streaming platform**. Think of it as a durable, high-throughput message bus:

```
┌──────────┐     publish     ┌─────────────────┐     subscribe     ┌──────────┐
│ Producer │ ──────────────► │  Kafka Broker    │ ────────────────► │ Consumer │
│ (writer) │                 │  (topic/partition)│                   │ (reader) │
└──────────┘                 └─────────────────┘                   └──────────┘
```

**Key difference from traditional message queues**: Messages are **retained** (not deleted on read). Multiple consumer groups can independently read the same data.

---

## Core Concepts

### 1. Topics

A **topic** is a named category/feed of messages. Analogous to a database table.

```
Topic: "orders"
  ├── Partition 0: [msg0, msg1, msg4, msg7, ...]
  ├── Partition 1: [msg2, msg5, msg8, ...]
  └── Partition 2: [msg3, msg6, msg9, ...]
```

In this project, topics are declared in `KafkaTopicConfig.java`:

```java
@Bean
public NewTopic ordersTopic() {
    return TopicBuilder.name("orders")
            .partitions(3)   // split into 3 partitions
            .replicas(1)     // 1 copy (single broker)
            .build();
}
```

### 2. Partitions

Each topic is split into **partitions** — ordered, append-only logs. Partitions enable:
- **Parallelism**: Multiple consumers read different partitions simultaneously
- **Ordering**: Messages within a single partition are strictly ordered
- **Scalability**: Partitions can live on different brokers

**Partition assignment**: When you send a message with a **key**, Kafka hashes the key to determine the partition. Same key → same partition → guaranteed order for that key.

```java
// orderId is the key — all messages for order "abc123" go to the same partition
kafkaTemplate.send("orders", event.orderId(), event);
```

### 3. Offsets

Each message in a partition gets a sequential **offset** (0, 1, 2, ...). Consumers track their position by committing offsets.

```
Partition 0: [offset:0] [offset:1] [offset:2] [offset:3] [offset:4]
                                          ↑
                                  consumer's committed offset
                                  (will read offset:3 next)
```

### 4. Consumer Groups

A **consumer group** is a set of consumers that cooperate to consume a topic. Kafka assigns each partition to exactly one consumer in the group:

```
Topic "orders" (3 partitions)

Consumer Group: "order-processing-group"
  Consumer A → Partition 0
  Consumer B → Partition 1
  Consumer C → Partition 2

Consumer Group: "order-analytics-group"  (independent copy!)
  Consumer X → Partition 0, 1, 2
```

**Key rules**:
- Each partition is consumed by **at most one** consumer per group
- Different groups get **independent copies** of every message
- More consumers than partitions = some consumers sit idle

In this project, we have TWO consumer groups reading the same "orders" topic to demonstrate this:

```java
@KafkaListener(topics = "orders", groupId = "order-processing-group")
public void consumeOrder(OrderEvent order) { ... }

@KafkaListener(topics = "orders", groupId = "order-analytics-group")
public void consumeOrderRaw(ConsumerRecord<String, OrderEvent> record) { ... }
```

---

## How This Project Works

### Architecture

```
 HTTP Request (curl)
       │
       ▼
 ┌─────────────────┐
 │ OrderController  │   REST API — receives order JSON
 │   (Spring MVC)   │
 └────────┬────────┘
          │ calls
          ▼
 ┌─────────────────┐
 │  OrderProducer   │   Serializes to JSON, sends to Kafka
 │ (KafkaTemplate)  │
 └────────┬────────┘
          │ send()
          ▼
 ┌─────────────────────────────────────────┐
 │         Kafka Broker (embedded)          │
 │                                          │
 │  Topic: "orders" [P0] [P1] [P2]        │
 │  Topic: "notifications" [P0]            │
 └────────┬──────────────────┬─────────────┘
          │                  │
          ▼                  ▼
 ┌────────────────┐  ┌────────────────┐
 │ OrderConsumer   │  │ OrderConsumer   │
 │ (processing     │  │ (analytics      │
 │  group)         │  │  group)         │
 └────────────────┘  └────────────────┘
```

### File-by-File Walkthrough

| File | Role |
|------|------|
| `KafkaDemoApplication.java` | Spring Boot entry point |
| `model/OrderEvent.java` | The message payload — a Java `record` with orderId, product, quantity, price, timestamp |
| `config/EmbeddedKafkaConfig.java` | Starts an in-memory Kafka broker (no Docker needed) |
| `config/KafkaTopicConfig.java` | Declares topics ("orders", "notifications") with partition/replica settings |
| `config/KafkaProducerConfig.java` | Producer settings: bootstrap servers, serializers, acks, idempotence |
| `config/KafkaConsumerConfig.java` | Consumer settings: group ID, deserializers, offset reset policy, concurrency |
| `producer/OrderProducer.java` | Service that sends messages via `KafkaTemplate.send()` |
| `producer/OrderController.java` | REST endpoints to trigger message production |
| `consumer/OrderConsumer.java` | `@KafkaListener` methods that receive and process messages |

### The Message Lifecycle

1. **You hit the REST API** → `POST /api/orders` with JSON body
2. **Controller** creates an `OrderEvent` record and calls `OrderProducer.sendOrder()`
3. **Producer** serializes the event to JSON and sends it:
   ```java
   kafkaTemplate.send("orders", event.orderId(), event);
   //                  topic     key              value
   ```
4. **Kafka broker** receives the message, appends it to a partition (determined by hashing the key), and acknowledges
5. **Consumers** with `@KafkaListener(topics = "orders")` are polling in background threads. They receive the message, deserialize it, and process it
6. **Both consumer groups** get a copy — the "processing" group and the "analytics" group

---

## Key Producer Concepts

### Serialization

Kafka stores bytes. The producer must serialize your objects:
- **Key**: `StringSerializer` (orderId → bytes)
- **Value**: `JsonSerializer` (OrderEvent → JSON bytes)

### Acknowledgments (acks)

Controls durability guarantees:
| Setting | Meaning | Throughput | Durability |
|---------|---------|------------|------------|
| `acks=0` | Don't wait for any acknowledgment | Highest | Lowest (may lose data) |
| `acks=1` | Wait for leader broker only | Medium | Medium |
| `acks=all` | Wait for all in-sync replicas | Lowest | Highest (no data loss) |

This project uses `acks=all` — the safest option.

### Idempotent Producer

```java
props.put(ProducerConfig.ENABLE_IDEMPOTENCE_CONFIG, true);
```

Prevents duplicate messages if the producer retries (e.g., network timeout after broker received the message). Kafka assigns a producer ID and sequence number to detect duplicates.

---

## Key Consumer Concepts

### @KafkaListener

Spring Kafka's declarative consumer. The framework handles:
- Polling the broker in a background thread
- Deserializing messages
- Calling your annotated method
- Committing offsets (by default, auto-commit after processing)

### auto-offset-reset

What to do when a consumer group has no committed offset:
| Setting | Behavior |
|---------|----------|
| `earliest` | Read from the beginning of the topic |
| `latest` | Only read new messages from now on |
| `none` | Throw an error |

### Concurrency

```java
factory.setConcurrency(3);
```

Creates 3 consumer threads. Each thread is assigned partitions. With 3 partitions and 3 threads, each thread handles 1 partition — maximum parallelism.

---

## Interview Talking Points

### "Explain Kafka Producer/Consumer flow"

> A producer serializes a message and sends it to a Kafka topic. The broker appends it to a partition based on the message key hash. Consumers in a consumer group poll the broker; Kafka assigns partitions to consumers so each partition has exactly one consumer per group. Consumers track their position via offsets.

### "How does Kafka guarantee ordering?"

> Ordering is guaranteed **within a partition**, not across partitions. To ensure order for related messages, use the same key (e.g., orderId) — Kafka hashes it to the same partition.

### "What happens if a consumer dies?"

> Kafka performs a **rebalance** — it reassigns the dead consumer's partitions to remaining consumers in the group. The new consumer resumes from the last committed offset.

### "How is Kafka different from RabbitMQ?"

> Kafka retains messages after consumption (log-based); RabbitMQ deletes them. Kafka supports multiple consumer groups reading the same data independently. Kafka is optimized for high throughput and event streaming; RabbitMQ is better for traditional request-reply patterns.

### "What is a consumer group?"

> A logical subscriber. All consumers in the same group share the partitions of a topic — each partition goes to exactly one consumer. Different groups get independent copies of all messages. This enables both load balancing (within a group) and fan-out (across groups).

---

## Project Structure

```
java/
├── pom.xml
├── KAFKA.md                          ← you are here
└── src/main/java/com/example/kafka/
    ├── KafkaDemoApplication.java     ← Spring Boot entry point
    ├── config/
    │   ├── EmbeddedKafkaConfig.java  ← In-memory Kafka broker
    │   ├── KafkaTopicConfig.java     ← Topic declarations
    │   ├── KafkaProducerConfig.java  ← Producer bean config
    │   └── KafkaConsumerConfig.java  ← Consumer bean config
    ├── model/
    │   └── OrderEvent.java           ← Message payload (Java record)
    ├── producer/
    │   ├── OrderProducer.java        ← KafkaTemplate send logic
    │   └── OrderController.java      ← REST endpoints
    └── consumer/
        └── OrderConsumer.java        ← @KafkaListener methods
```

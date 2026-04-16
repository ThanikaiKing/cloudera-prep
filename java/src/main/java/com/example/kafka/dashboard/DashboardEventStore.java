package com.example.kafka.dashboard;

import org.springframework.stereotype.Component;

import java.time.Instant;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.atomic.AtomicLong;

/**
 * In-memory store that captures every produce/consume event so the SSE
 * stream and REST endpoints can serve them to the dashboard.
 */
@Component
public class DashboardEventStore {

    public record KafkaEvent(
            long id,
            String type,       // "produced" | "consumed"
            String topic,
            int partition,
            long offset,
            String key,
            String value,
            String consumerGroup,
            Instant timestamp
    ) {}

    private final AtomicLong idSeq = new AtomicLong();
    private final CopyOnWriteArrayList<KafkaEvent> events = new CopyOnWriteArrayList<>();

    private final AtomicLong producedCount = new AtomicLong();
    private final AtomicLong consumedCount = new AtomicLong();

    // partition -> message count
    private final ConcurrentHashMap<String, AtomicLong> partitionCounts = new ConcurrentHashMap<>();

    // consumerGroup -> latest offset per topic-partition
    private final ConcurrentHashMap<String, ConcurrentHashMap<String, Long>> groupOffsets = new ConcurrentHashMap<>();

    // topic-partition -> latest produced offset
    private final ConcurrentHashMap<String, Long> latestProducedOffsets = new ConcurrentHashMap<>();

    public KafkaEvent recordProduced(String topic, int partition, long offset, String key, String value) {
        producedCount.incrementAndGet();
        String partKey = topic + "-" + partition;
        partitionCounts.computeIfAbsent(partKey, k -> new AtomicLong()).incrementAndGet();
        latestProducedOffsets.merge(partKey, offset, Math::max);

        KafkaEvent event = new KafkaEvent(
                idSeq.incrementAndGet(), "produced", topic, partition, offset, key, value, null, Instant.now()
        );
        events.add(event);
        trimOldEvents();
        return event;
    }

    public KafkaEvent recordConsumed(String topic, int partition, long offset, String key, String value, String consumerGroup) {
        consumedCount.incrementAndGet();
        String partKey = topic + "-" + partition;
        groupOffsets
                .computeIfAbsent(consumerGroup, k -> new ConcurrentHashMap<>())
                .merge(partKey, offset, Math::max);

        KafkaEvent event = new KafkaEvent(
                idSeq.incrementAndGet(), "consumed", topic, partition, offset, key, value, consumerGroup, Instant.now()
        );
        events.add(event);
        trimOldEvents();
        return event;
    }

    public List<KafkaEvent> getEventsSince(long afterId) {
        return events.stream().filter(e -> e.id() > afterId).toList();
    }

    public List<KafkaEvent> getRecentEvents(int limit) {
        int size = events.size();
        int from = Math.max(0, size - limit);
        return events.subList(from, size);
    }

    public long getProducedCount() { return producedCount.get(); }
    public long getConsumedCount() { return consumedCount.get(); }

    public Map<String, Long> getPartitionCounts() {
        Map<String, Long> result = new TreeMap<>();
        partitionCounts.forEach((k, v) -> result.put(k, v.get()));
        return result;
    }

    public Map<String, Map<String, Long>> getConsumerLag() {
        Map<String, Map<String, Long>> lag = new TreeMap<>();
        groupOffsets.forEach((group, offsets) -> {
            Map<String, Long> groupLag = new TreeMap<>();
            offsets.forEach((partKey, consumedOffset) -> {
                Long producedOffset = latestProducedOffsets.get(partKey);
                if (producedOffset != null) {
                    long lagValue = producedOffset - consumedOffset;
                    if (lagValue > 0) {
                        groupLag.put(partKey, lagValue);
                    }
                }
            });
            if (!groupLag.isEmpty()) {
                lag.put(group, groupLag);
            }
        });
        return lag;
    }

    public Map<String, Long> getLatestProducedOffsets() {
        return new TreeMap<>(latestProducedOffsets);
    }

    private void trimOldEvents() {
        while (events.size() > 500) {
            events.remove(0);
        }
    }
}

package com.example.kafka.consumer;

import com.example.kafka.config.KafkaTopicConfig;
import com.example.kafka.dashboard.DashboardEventStore;
import com.example.kafka.dashboard.SseController;
import com.example.kafka.model.OrderEvent;
import org.apache.kafka.clients.consumer.ConsumerRecord;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.kafka.support.KafkaHeaders;
import org.springframework.messaging.handler.annotation.Header;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.stereotype.Service;

@Service
public class OrderConsumer {

    private static final Logger log = LoggerFactory.getLogger(OrderConsumer.class);

    private final DashboardEventStore eventStore;
    private final SseController sseController;

    public OrderConsumer(DashboardEventStore eventStore, SseController sseController) {
        this.eventStore = eventStore;
        this.sseController = sseController;
    }

    /**
     * APPROACH 1: Simple listener — Spring auto-deserializes the JSON payload.
     *
     * The @KafkaListener annotation subscribes this method to the "orders" topic.
     * Spring Kafka polls the broker in a background thread and invokes this method
     * for each record received.
     *
     * groupId ties this consumer to a consumer group. Kafka ensures each partition
     * is consumed by exactly ONE consumer in a group (load balancing).
     */
    @KafkaListener(
            topics = KafkaTopicConfig.ORDERS_TOPIC,
            groupId = "order-processing-group",
            containerFactory = "kafkaListenerContainerFactory"
    )
    public void consumeOrder(
            @Payload OrderEvent order,
            @Header(KafkaHeaders.RECEIVED_PARTITION) int partition,
            @Header(KafkaHeaders.OFFSET) long offset
    ) {
        log.info("◀ Consumed order: id={}, product={}, qty={}, price={} | partition={}, offset={}",
                order.orderId(), order.product(), order.quantity(), order.price(), partition, offset);

        var dashEvent = eventStore.recordConsumed(
                KafkaTopicConfig.ORDERS_TOPIC, partition, offset,
                order.orderId(), order.toString(), "order-processing-group"
        );
        sseController.broadcast(dashEvent);
    }

    /**
     * APPROACH 2: Raw ConsumerRecord — gives full access to headers, key, value, metadata.
     *
     * Separate consumer group so it gets its OWN copy of every message
     * (different group = independent consumption).
     */
    @KafkaListener(
            topics = KafkaTopicConfig.ORDERS_TOPIC,
            groupId = "order-analytics-group"
    )
    public void consumeOrderRaw(ConsumerRecord<String, OrderEvent> record) {
        log.info("📊 [Analytics] key={}, value={}, topic={}, partition={}, offset={}, timestamp={}",
                record.key(), record.value(), record.topic(), record.partition(), record.offset(), record.timestamp());

        var dashEvent = eventStore.recordConsumed(
                record.topic(), record.partition(), record.offset(),
                record.key(), String.valueOf(record.value()), "order-analytics-group"
        );
        sseController.broadcast(dashEvent);
    }

    /**
     * Listener for the simple "notifications" string topic.
     */
    @KafkaListener(
            topics = KafkaTopicConfig.NOTIFICATIONS_TOPIC,
            groupId = "notification-group"
    )
    public void consumeNotification(
            ConsumerRecord<String, String> record
    ) {
        log.info("🔔 Notification received: {}", record.value());

        var dashEvent = eventStore.recordConsumed(
                record.topic(), record.partition(), record.offset(),
                record.key(), record.value(), "notification-group"
        );
        sseController.broadcast(dashEvent);
    }
}

package com.example.kafka.consumer;

import com.example.kafka.config.KafkaTopicConfig;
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
                order.orderId(),
                order.product(),
                order.quantity(),
                order.price(),
                partition,
                offset);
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
                record.key(),
                record.value(),
                record.topic(),
                record.partition(),
                record.offset(),
                record.timestamp());
    }

    /**
     * Listener for the simple "notifications" string topic.
     */
    @KafkaListener(
            topics = KafkaTopicConfig.NOTIFICATIONS_TOPIC,
            groupId = "notification-group"
    )
    public void consumeNotification(String message) {
        log.info("🔔 Notification received: {}", message);
    }
}

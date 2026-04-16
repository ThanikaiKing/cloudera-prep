package com.example.kafka.producer;

import com.example.kafka.config.KafkaTopicConfig;
import com.example.kafka.dashboard.DashboardEventStore;
import com.example.kafka.dashboard.SseController;
import com.example.kafka.model.OrderEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.kafka.support.SendResult;
import org.springframework.stereotype.Service;

import java.util.concurrent.CompletableFuture;

@Service
public class OrderProducer {

    private static final Logger log = LoggerFactory.getLogger(OrderProducer.class);

    private final KafkaTemplate<String, Object> kafkaTemplate;
    private final DashboardEventStore eventStore;
    private final SseController sseController;

    public OrderProducer(KafkaTemplate<String, Object> kafkaTemplate,
                         DashboardEventStore eventStore,
                         SseController sseController) {
        this.kafkaTemplate = kafkaTemplate;
        this.eventStore = eventStore;
        this.sseController = sseController;
    }

    /**
     * Sends an OrderEvent to the "orders" topic.
     *
     * Key = orderId  →  Kafka hashes this to decide which PARTITION the message lands in.
     *                    Same orderId always goes to the same partition (ordering guarantee).
     */
    public void sendOrder(OrderEvent event) {
        log.info("▶ Producing order: {} to topic [{}]", event.orderId(), KafkaTopicConfig.ORDERS_TOPIC);

        CompletableFuture<SendResult<String, Object>> future =
                kafkaTemplate.send(KafkaTopicConfig.ORDERS_TOPIC, event.orderId(), event);

        future.whenComplete((result, ex) -> {
            if (ex != null) {
                log.error("✖ Failed to send order {}: {}", event.orderId(), ex.getMessage());
            } else {
                var metadata = result.getRecordMetadata();
                log.info("✔ Order {} sent → topic={}, partition={}, offset={}",
                        event.orderId(),
                        metadata.topic(),
                        metadata.partition(),
                        metadata.offset());

                var dashEvent = eventStore.recordProduced(
                        metadata.topic(), metadata.partition(), metadata.offset(),
                        event.orderId(), event.toString()
                );
                sseController.broadcast(dashEvent);
            }
        });
    }

    /**
     * Fire-and-forget send to the notifications topic (simpler pattern).
     */
    public void sendNotification(String message) {
        log.info("▶ Producing notification: {}", message);

        kafkaTemplate.send(KafkaTopicConfig.NOTIFICATIONS_TOPIC, message)
                .whenComplete((result, ex) -> {
                    if (ex == null) {
                        var metadata = result.getRecordMetadata();
                        var dashEvent = eventStore.recordProduced(
                                metadata.topic(), metadata.partition(), metadata.offset(),
                                null, message
                        );
                        sseController.broadcast(dashEvent);
                    }
                });
    }
}

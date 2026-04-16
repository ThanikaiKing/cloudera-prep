package com.example.kafka.model;

import java.time.Instant;

/**
 * Domain event published to Kafka when an order is placed.
 * This is the message payload that flows through the Kafka topic.
 */
public record OrderEvent(
        String orderId,
        String product,
        int quantity,
        double price,
        Instant timestamp
) {
    public static OrderEvent create(String orderId, String product, int quantity, double price) {
        return new OrderEvent(orderId, product, quantity, price, Instant.now());
    }
}

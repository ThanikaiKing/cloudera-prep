package com.example.kafka.producer;

import com.example.kafka.model.OrderEvent;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.UUID;

/**
 * REST API to trigger Kafka message production.
 * Hit these endpoints with curl/Postman to publish messages.
 */
@RestController
@RequestMapping("/api")
public class OrderController {

    private final OrderProducer producer;

    public OrderController(OrderProducer producer) {
        this.producer = producer;
    }

    /**
     * POST /api/orders
     * Body: { "product": "Laptop", "quantity": 2, "price": 999.99 }
     *
     * Creates an OrderEvent and publishes it to the "orders" Kafka topic.
     */
    @PostMapping("/orders")
    public ResponseEntity<Map<String, String>> placeOrder(@RequestBody Map<String, Object> body) {
        String orderId = UUID.randomUUID().toString().substring(0, 8);
        String product = (String) body.get("product");
        int quantity = ((Number) body.get("quantity")).intValue();
        double price = ((Number) body.get("price")).doubleValue();

        OrderEvent event = OrderEvent.create(orderId, product, quantity, price);
        producer.sendOrder(event);

        return ResponseEntity.ok(Map.of(
                "status", "accepted",
                "orderId", orderId,
                "message", "Order published to Kafka topic 'orders'"
        ));
    }

    /**
     * POST /api/orders/bulk?count=10
     *
     * Publishes multiple orders to demonstrate partitioning and parallel consumption.
     */
    @PostMapping("/orders/bulk")
    public ResponseEntity<Map<String, String>> bulkOrders(@RequestParam(defaultValue = "5") int count) {
        String[] products = {"Laptop", "Phone", "Tablet", "Monitor", "Keyboard"};
        for (int i = 0; i < count; i++) {
            String orderId = UUID.randomUUID().toString().substring(0, 8);
            String product = products[i % products.length];
            OrderEvent event = OrderEvent.create(orderId, product, i + 1, (i + 1) * 49.99);
            producer.sendOrder(event);
        }
        return ResponseEntity.ok(Map.of(
                "status", "accepted",
                "count", String.valueOf(count),
                "message", count + " orders published to Kafka"
        ));
    }

    /**
     * POST /api/notify?msg=Hello+World
     *
     * Simple string message to the "notifications" topic.
     */
    @PostMapping("/notify")
    public ResponseEntity<Map<String, String>> notify(@RequestParam String msg) {
        producer.sendNotification(msg);
        return ResponseEntity.ok(Map.of("status", "sent", "topic", "notifications"));
    }
}

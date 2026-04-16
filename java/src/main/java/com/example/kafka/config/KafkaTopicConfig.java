package com.example.kafka.config;

import org.apache.kafka.clients.admin.NewTopic;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.kafka.config.TopicBuilder;

/**
 * Declares Kafka topics at startup.
 * Spring Boot auto-creates these topics via the AdminClient if they don't already exist.
 */
@Configuration
public class KafkaTopicConfig {

    public static final String ORDERS_TOPIC = "orders";
    public static final String NOTIFICATIONS_TOPIC = "notifications";

    @Bean
    public NewTopic ordersTopic() {
        return TopicBuilder.name(ORDERS_TOPIC)
                .partitions(3)       // 3 partitions for parallel consumption
                .replicas(1)         // replication factor 1 (single broker)
                .build();
    }

    @Bean
    public NewTopic notificationsTopic() {
        return TopicBuilder.name(NOTIFICATIONS_TOPIC)
                .partitions(1)
                .replicas(1)
                .build();
    }
}

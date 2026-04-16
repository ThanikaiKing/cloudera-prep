package com.example.kafka.config;

import jakarta.annotation.PreDestroy;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.kafka.test.EmbeddedKafkaZKBroker;

/**
 * Starts an in-memory Kafka broker so you can run the app with zero external dependencies.
 * The broker shuts down automatically when the Spring context closes.
 *
 * In production, you'd remove this class and point bootstrap-servers to your real Kafka cluster.
 */
@Configuration
public class EmbeddedKafkaConfig {

    private static final Logger log = LoggerFactory.getLogger(EmbeddedKafkaConfig.class);

    private EmbeddedKafkaZKBroker broker;

    @Bean
    public EmbeddedKafkaZKBroker embeddedKafkaBroker() {
        log.info("Starting embedded Kafka broker...");
        broker = new EmbeddedKafkaZKBroker(
                1,       // number of brokers
                false,   // don't use controlled shutdown
                3,       // default partitions per auto-created topic
                KafkaTopicConfig.ORDERS_TOPIC,
                KafkaTopicConfig.NOTIFICATIONS_TOPIC
        );
        broker.kafkaPorts(9092);
        broker.afterPropertiesSet();
        log.info("Embedded Kafka running on: {}", broker.getBrokersAsString());
        return broker;
    }

    @PreDestroy
    public void shutdown() {
        if (broker != null) {
            log.info("Shutting down embedded Kafka...");
            broker.destroy();
        }
    }
}

package com.example.kafka.dashboard;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.LinkedHashMap;
import java.util.Map;

/**
 * REST endpoints the dashboard polls for aggregate stats and lag.
 */
@RestController
@RequestMapping("/dashboard/api")
public class DashboardApiController {

    private final DashboardEventStore store;

    public DashboardApiController(DashboardEventStore store) {
        this.store = store;
    }

    @GetMapping("/stats")
    public Map<String, Object> stats() {
        Map<String, Object> result = new LinkedHashMap<>();
        result.put("producedCount", store.getProducedCount());
        result.put("consumedCount", store.getConsumedCount());
        result.put("partitionCounts", store.getPartitionCounts());
        result.put("latestOffsets", store.getLatestProducedOffsets());
        result.put("consumerLag", store.getConsumerLag());
        return result;
    }
}

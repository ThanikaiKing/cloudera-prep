package com.example.kafka.dashboard;

import org.apache.kafka.clients.admin.AdminClient;
import org.apache.kafka.clients.admin.ConsumerGroupDescription;
import org.apache.kafka.clients.admin.ListConsumerGroupsResult;
import org.apache.kafka.clients.admin.MemberDescription;
import org.apache.kafka.common.TopicPartition;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.*;
import java.util.concurrent.TimeUnit;
import java.util.stream.Collectors;

/**
 * REST endpoints the dashboard polls for aggregate stats, lag, and consumer group details.
 */
@RestController
@RequestMapping("/dashboard/api")
public class DashboardApiController {

    private static final Logger log = LoggerFactory.getLogger(DashboardApiController.class);

    private final DashboardEventStore store;
    private final AdminClient adminClient;

    public DashboardApiController(DashboardEventStore store, AdminClient adminClient) {
        this.store = store;
        this.adminClient = adminClient;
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

    /**
     * Queries the Kafka broker via AdminClient to get live consumer group membership:
     * which consumers exist in each group, and which partitions they're assigned to.
     */
    @GetMapping("/groups")
    public List<Map<String, Object>> consumerGroups() {
        try {
            ListConsumerGroupsResult listResult = adminClient.listConsumerGroups();
            List<String> groupIds = listResult.all().get(5, TimeUnit.SECONDS)
                    .stream()
                    .map(g -> g.groupId())
                    .filter(id -> !id.startsWith("__")) // skip internal groups
                    .toList();

            if (groupIds.isEmpty()) return List.of();

            Map<String, ConsumerGroupDescription> descriptions =
                    adminClient.describeConsumerGroups(groupIds).all().get(5, TimeUnit.SECONDS);

            List<Map<String, Object>> result = new ArrayList<>();

            for (var entry : descriptions.entrySet()) {
                String groupId = entry.getKey();
                ConsumerGroupDescription desc = entry.getValue();

                Map<String, Object> groupInfo = new LinkedHashMap<>();
                groupInfo.put("groupId", groupId);
                groupInfo.put("state", desc.state().toString());
                groupInfo.put("memberCount", desc.members().size());
                groupInfo.put("coordinator", desc.coordinator().host() + ":" + desc.coordinator().port());

                List<Map<String, Object>> members = new ArrayList<>();
                for (MemberDescription member : desc.members()) {
                    Map<String, Object> memberInfo = new LinkedHashMap<>();
                    memberInfo.put("consumerId", member.consumerId());
                    memberInfo.put("clientId", member.clientId());
                    memberInfo.put("host", member.host());

                    List<String> assignments = member.assignment().topicPartitions().stream()
                            .map(tp -> tp.topic() + "-" + tp.partition())
                            .sorted()
                            .collect(Collectors.toList());
                    memberInfo.put("assignments", assignments);

                    members.add(memberInfo);
                }

                groupInfo.put("members", members);
                result.add(groupInfo);
            }

            result.sort(Comparator.comparing(m -> (String) m.get("groupId")));
            return result;

        } catch (Exception e) {
            log.warn("Failed to describe consumer groups: {}", e.getMessage());
            return List.of();
        }
    }
}

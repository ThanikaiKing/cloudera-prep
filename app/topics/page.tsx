"use client";

import { useState, useEffect } from "react";
import TopicCard from "@/components/TopicCard";
import { topics, TopicCategory } from "@/data/topics";
import { isTopicStudied, toggleTopic } from "@/lib/progress";

const filters: { label: string; value: TopicCategory | "All" }[] = [
  { label: "All", value: "All" },
  { label: "Cloudera", value: "Cloudera" },
  { label: "Java", value: "Java" },
  { label: "Data Structures", value: "DS" },
];

export default function TopicsPage() {
  const [mounted, setMounted] = useState(false);
  const [filter, setFilter] = useState<TopicCategory | "All">("All");
  const [studied, setStudied] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setMounted(true);
    const s: Record<string, boolean> = {};
    topics.forEach((t) => {
      s[t.slug] = isTopicStudied(t.slug);
    });
    setStudied(s);
  }, []);

  if (!mounted) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    );
  }

  const filtered =
    filter === "All" ? topics : topics.filter((t) => t.category === filter);
  const studiedCount = topics.filter((t) => studied[t.slug]).length;

  function handleToggle(slug: string) {
    const next = toggleTopic(slug);
    setStudied((prev) => ({ ...prev, [slug]: next }));
  }

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Topics</h1>
          <p className="text-sm text-muted-foreground">
            {studiedCount}/{topics.length} studied
          </p>
        </div>
        <div className="flex gap-2 flex-wrap">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                filter === f.value
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-accent"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((topic) => (
          <TopicCard
            key={topic.slug}
            topic={topic}
            studied={!!studied[topic.slug]}
            onToggle={() => handleToggle(topic.slug)}
          />
        ))}
      </div>
    </div>
  );
}

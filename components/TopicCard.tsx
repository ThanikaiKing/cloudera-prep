"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { Topic } from "@/data/topics";

interface TopicCardProps {
  topic: Topic;
  studied: boolean;
  onToggle: () => void;
}

const categoryColors: Record<string, string> = {
  Cloudera: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  Java: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
  DS: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  LeetCode: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
};

export default function TopicCard({ topic, studied, onToggle }: TopicCardProps) {
  return (
    <Card
      className={cn(
        "group relative transition-all hover:shadow-md",
        studied && "ring-2 ring-green-500/50"
      )}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{topic.icon}</span>
            <div>
              <Link href={`/topics/${topic.slug}`}>
                <CardTitle className="text-base leading-tight hover:underline cursor-pointer">
                  {topic.title}
                </CardTitle>
              </Link>
              <CardDescription className="mt-1 line-clamp-2 text-xs">
                {topic.keyConcepts.slice(0, 3).join(" · ")}
              </CardDescription>
            </div>
          </div>
          <button
            onClick={(e) => {
              e.preventDefault();
              onToggle();
            }}
            className={cn(
              "shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs transition-colors",
              studied
                ? "bg-green-500 border-green-500 text-white"
                : "border-muted-foreground/30 hover:border-primary"
            )}
            title={studied ? "Mark as not studied" : "Mark as studied"}
          >
            {studied && "✓"}
          </button>
        </div>
        <div className="mt-2">
          <Badge variant="secondary" className={cn("text-xs", categoryColors[topic.category])}>
            {topic.category}
          </Badge>
        </div>
      </CardHeader>
    </Card>
  );
}

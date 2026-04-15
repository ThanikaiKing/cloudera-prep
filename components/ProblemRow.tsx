"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Problem } from "@/data/problems";
import type { ProblemStatus } from "@/lib/progress";

interface ProblemRowProps {
  problem: Problem;
  status: ProblemStatus;
  onCycle: () => void;
}

const difficultyColors: Record<string, string> = {
  Easy: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  Medium: "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200",
  Hard: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
};

const statusConfig: Record<ProblemStatus, { label: string; className: string }> = {
  todo: { label: "Todo", className: "bg-muted text-muted-foreground" },
  review: { label: "Review", className: "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200" },
  done: { label: "Done", className: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200" },
};

export default function ProblemRow({ problem, status, onCycle }: ProblemRowProps) {
  const sc = statusConfig[status];

  return (
    <div
      className={cn(
        "flex items-center gap-3 py-3 px-4 rounded-lg border border-border hover:bg-accent/50 transition-colors",
        status === "done" && "opacity-70"
      )}
    >
      <button
        onClick={onCycle}
        className={cn("shrink-0 px-2.5 py-1 rounded-full text-xs font-medium transition-colors", sc.className)}
        title="Click to cycle: Todo → Review → Done"
      >
        {sc.label}
      </button>

      <div className="flex-1 min-w-0">
        <a
          href={problem.url}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "text-sm font-medium hover:underline",
            status === "done" && "line-through"
          )}
        >
          {problem.lcNumber}. {problem.name}
        </a>
        <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
          {problem.notes}
        </p>
      </div>

      <div className="hidden sm:flex items-center gap-2 shrink-0">
        <Badge variant="secondary" className={cn("text-xs", difficultyColors[problem.difficulty])}>
          {problem.difficulty}
        </Badge>
        <Badge variant="outline" className="text-xs">
          {problem.category}
        </Badge>
      </div>
    </div>
  );
}

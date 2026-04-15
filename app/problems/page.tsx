"use client";

import { useState, useEffect } from "react";
import ProblemRow from "@/components/ProblemRow";
import { problems, Difficulty } from "@/data/problems";
import {
  getProblemStatus,
  cycleProblemStatus,
  ProblemStatus,
} from "@/lib/progress";

type FilterDifficulty = Difficulty | "All";
type FilterStatus = ProblemStatus | "all";

export default function ProblemsPage() {
  const [mounted, setMounted] = useState(false);
  const [statuses, setStatuses] = useState<Record<string, ProblemStatus>>({});
  const [diffFilter, setDiffFilter] = useState<FilterDifficulty>("All");
  const [statusFilter, setStatusFilter] = useState<FilterStatus>("all");

  useEffect(() => {
    setMounted(true);
    const s: Record<string, ProblemStatus> = {};
    problems.forEach((p) => {
      s[p.id] = getProblemStatus(p.id);
    });
    setStatuses(s);
  }, []);

  if (!mounted) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    );
  }

  function handleCycle(id: string) {
    const next = cycleProblemStatus(id);
    setStatuses((prev) => ({ ...prev, [id]: next }));
  }

  const doneCount = problems.filter((p) => statuses[p.id] === "done").length;
  const reviewCount = problems.filter((p) => statuses[p.id] === "review").length;

  let filtered = problems;
  if (diffFilter !== "All") {
    filtered = filtered.filter((p) => p.difficulty === diffFilter);
  }
  if (statusFilter !== "all") {
    filtered = filtered.filter((p) => (statuses[p.id] || "todo") === statusFilter);
  }

  const diffButtons: { label: string; value: FilterDifficulty }[] = [
    { label: "All", value: "All" },
    { label: "Easy", value: "Easy" },
    { label: "Medium", value: "Medium" },
    { label: "Hard", value: "Hard" },
  ];

  const statusButtons: { label: string; value: FilterStatus }[] = [
    { label: "All", value: "all" },
    { label: "Todo", value: "todo" },
    { label: "Review", value: "review" },
    { label: "Done", value: "done" },
  ];

  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold">LeetCode Tracker</h1>
        <p className="text-sm text-muted-foreground mt-1">
          {doneCount}/{problems.length} solved · {reviewCount} in review ·
          Click status to cycle: Todo → Review → Done
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex gap-1.5 flex-wrap">
          <span className="text-xs text-muted-foreground self-center mr-1">
            Difficulty:
          </span>
          {diffButtons.map((b) => (
            <button
              key={b.value}
              onClick={() => setDiffFilter(b.value)}
              className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                diffFilter === b.value
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-accent"
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>
        <div className="flex gap-1.5 flex-wrap">
          <span className="text-xs text-muted-foreground self-center mr-1">
            Status:
          </span>
          {statusButtons.map((b) => (
            <button
              key={b.value}
              onClick={() => setStatusFilter(b.value)}
              className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                statusFilter === b.value
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-accent"
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>
      </div>

      {/* Problem List */}
      <div className="space-y-2">
        {filtered.length === 0 ? (
          <p className="text-sm text-muted-foreground py-8 text-center">
            No problems match the current filters.
          </p>
        ) : (
          filtered.map((problem) => (
            <ProblemRow
              key={problem.id}
              problem={problem}
              status={statuses[problem.id] || "todo"}
              onCycle={() => handleCycle(problem.id)}
            />
          ))
        )}
      </div>
    </div>
  );
}

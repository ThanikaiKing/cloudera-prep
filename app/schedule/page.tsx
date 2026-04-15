"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import CheckItem from "@/components/CheckItem";
import { schedule } from "@/data/schedule";
import { isTaskDone, toggleTask, getStartDate } from "@/lib/progress";

function getDaysSince(startDate: string): number {
  const start = new Date(startDate);
  const now = new Date();
  start.setHours(0, 0, 0, 0);
  now.setHours(0, 0, 0, 0);
  return Math.floor((now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
}

export default function SchedulePage() {
  const [mounted, setMounted] = useState(false);
  const [taskStates, setTaskStates] = useState<Record<string, boolean>>({});
  const [expandedDay, setExpandedDay] = useState<number | null>(null);

  useEffect(() => {
    setMounted(true);
    const states: Record<string, boolean> = {};
    schedule.forEach((day) =>
      day.tasks.forEach((t) => {
        states[t.id] = isTaskDone(t.id);
      })
    );
    setTaskStates(states);

    const currentDay = Math.max(0, Math.min(8, getDaysSince(getStartDate())));
    setExpandedDay(currentDay);
  }, []);

  if (!mounted) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    );
  }

  const currentDay = Math.max(0, Math.min(8, getDaysSince(getStartDate())));

  function handleToggle(taskId: string) {
    const next = toggleTask(taskId);
    setTaskStates((prev) => ({ ...prev, [taskId]: next }));
  }

  function getTaskHref(task: (typeof schedule)[0]["tasks"][0]) {
    if (task.topicSlug) return `/topics/${task.topicSlug}`;
    if (task.problemId) return `/problems`;
    return undefined;
  }

  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto space-y-4">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Study Plan</h1>
        <p className="text-muted-foreground text-sm mt-1">
          8-day roadmap from HR prep to technical rounds. Click a day to expand.
        </p>
      </div>

      {schedule.map((day) => {
        const doneTasks = day.tasks.filter((t) => taskStates[t.id]).length;
        const totalTasks = day.tasks.length;
        const pct = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;
        const isExpanded = expandedDay === day.day;
        const isToday = day.day === currentDay;
        const isPast = day.day < currentDay;

        return (
          <Card
            key={day.day}
            className={
              isToday
                ? "ring-2 ring-primary"
                : isPast && pct === 100
                  ? "border-green-300 dark:border-green-800"
                  : ""
            }
          >
            <CardHeader
              className="cursor-pointer select-none pb-3"
              onClick={() => setExpandedDay(isExpanded ? null : day.day)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-lg">{isExpanded ? "▼" : "▶"}</span>
                  <div>
                    <CardTitle className="text-base flex items-center gap-2">
                      {day.title}
                      {isToday && (
                        <Badge className="text-xs bg-primary text-primary-foreground">
                          TODAY
                        </Badge>
                      )}
                      {isPast && pct === 100 && (
                        <Badge variant="secondary" className="text-xs bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          COMPLETE
                        </Badge>
                      )}
                    </CardTitle>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {day.focus} · {day.subtitle}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">{pct}%</p>
                  <p className="text-xs text-muted-foreground">
                    {doneTasks}/{totalTasks}
                  </p>
                </div>
              </div>
            </CardHeader>
            {isExpanded && (
              <CardContent className="pt-0 border-t border-border">
                <div className="space-y-1 mt-3">
                  {day.tasks.map((task) => {
                    const href = getTaskHref(task);
                    return (
                      <div key={task.id} className="flex items-center gap-2">
                        <CheckItem
                          label={task.label}
                          checked={!!taskStates[task.id]}
                          onToggle={() => handleToggle(task.id)}
                        />
                        {href && (
                          <Link
                            href={href}
                            className="text-xs text-primary hover:underline shrink-0"
                          >
                            Open →
                          </Link>
                        )}
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            )}
          </Card>
        );
      })}
    </div>
  );
}

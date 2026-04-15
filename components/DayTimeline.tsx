"use client";

import { cn } from "@/lib/utils";
import { schedule } from "@/data/schedule";

interface DayTimelineProps {
  currentDay: number;
  taskStatuses: Record<string, boolean>;
}

export default function DayTimeline({ currentDay, taskStatuses }: DayTimelineProps) {
  return (
    <div className="flex gap-1 overflow-x-auto pb-2">
      {schedule.map((day) => {
        const totalTasks = day.tasks.length;
        const doneTasks = day.tasks.filter((t) => taskStatuses[t.id]).length;
        const pct = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;
        const isToday = day.day === currentDay;
        const isPast = day.day < currentDay;
        const isFuture = day.day > currentDay;

        return (
          <div
            key={day.day}
            className={cn(
              "flex flex-col items-center min-w-[72px] rounded-lg p-2 transition-colors",
              isToday && "bg-primary text-primary-foreground ring-2 ring-primary",
              isPast && pct === 100 && "bg-green-100 dark:bg-green-900/30",
              isPast && pct < 100 && "bg-amber-100 dark:bg-amber-900/30",
              isFuture && "bg-muted/50"
            )}
          >
            <span className={cn("text-xs font-medium", isToday && "text-primary-foreground", !isToday && "text-muted-foreground")}>
              Day {day.day}
            </span>
            <span className={cn("text-lg font-bold", isToday && "text-primary-foreground")}>
              {pct}%
            </span>
            <span className={cn("text-[10px]", isToday && "text-primary-foreground/80", !isToday && "text-muted-foreground")}>
              {doneTasks}/{totalTasks}
            </span>
          </div>
        );
      })}
    </div>
  );
}

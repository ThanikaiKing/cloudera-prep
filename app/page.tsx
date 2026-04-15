"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import ProgressRing from "@/components/ProgressRing";
import DayTimeline from "@/components/DayTimeline";
import {
  getStartDate,
  getStudiedTopics,
  getAllProblemStatuses,
  getAllTaskStatuses,
} from "@/lib/progress";
import { topics } from "@/data/topics";
import { problems } from "@/data/problems";
import { schedule } from "@/data/schedule";

function getDaysSince(startDate: string): number {
  const start = new Date(startDate);
  const now = new Date();
  start.setHours(0, 0, 0, 0);
  now.setHours(0, 0, 0, 0);
  return Math.floor((now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
}

export default function DashboardPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    );
  }

  const startDate = getStartDate();
  const currentDay = Math.max(0, Math.min(8, getDaysSince(startDate)));
  const hrDaysLeft = Math.max(0, 1 - currentDay);
  const techDaysLeft = Math.max(0, 9 - currentDay);

  const studiedTopics = getStudiedTopics();
  const problemStatuses = getAllProblemStatuses();
  const taskStatuses = getAllTaskStatuses();

  const clouderaTopics = topics.filter((t) => t.category === "Cloudera");
  const javaTopics = topics.filter((t) => t.category === "Java");
  const dsTopics = topics.filter((t) => t.category === "DS");

  const clouderaPct =
    clouderaTopics.length > 0
      ? (clouderaTopics.filter((t) => studiedTopics[t.slug]).length / clouderaTopics.length) * 100
      : 0;
  const javaPct =
    javaTopics.length > 0
      ? (javaTopics.filter((t) => studiedTopics[t.slug]).length / javaTopics.length) * 100
      : 0;
  const dsPct =
    dsTopics.length > 0
      ? (dsTopics.filter((t) => studiedTopics[t.slug]).length / dsTopics.length) * 100
      : 0;
  const leetcodePct =
    problems.length > 0
      ? (problems.filter((p) => problemStatuses[p.id] === "done").length / problems.length) * 100
      : 0;

  const overallTopicsPct =
    topics.length > 0
      ? (topics.filter((t) => studiedTopics[t.slug]).length / topics.length) * 100
      : 0;

  const allTasks = schedule.flatMap((d) => d.tasks);
  const tasksPct =
    allTasks.length > 0
      ? (allTasks.filter((t) => taskStatuses[t.id]).length / allTasks.length) * 100
      : 0;

  const todaySchedule = schedule.find((d) => d.day === currentDay);

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto space-y-6">
      {/* Countdown Banner */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Card className="flex-1 border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/30">
          <CardContent className="p-4 flex items-center gap-3">
            <span className="text-3xl">🎤</span>
            <div>
              <p className="text-sm font-medium text-blue-800 dark:text-blue-200">HR Round</p>
              <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">
                {hrDaysLeft === 0 ? "Today!" : `${hrDaysLeft} day${hrDaysLeft !== 1 ? "s" : ""} left`}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="flex-1 border-purple-200 dark:border-purple-800 bg-purple-50 dark:bg-purple-950/30">
          <CardContent className="p-4 flex items-center gap-3">
            <span className="text-3xl">⚙️</span>
            <div>
              <p className="text-sm font-medium text-purple-800 dark:text-purple-200">Technical Rounds</p>
              <p className="text-2xl font-bold text-purple-900 dark:text-purple-100">
                {techDaysLeft === 0 ? "Today!" : `${techDaysLeft} day${techDaysLeft !== 1 ? "s" : ""} left`}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Day Timeline */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">8-Day Timeline</CardTitle>
        </CardHeader>
        <CardContent>
          <DayTimeline currentDay={currentDay} taskStatuses={taskStatuses} />
        </CardContent>
      </Card>

      {/* Progress Rings */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Progress by Category</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-2">
            <ProgressRing percent={clouderaPct} label="Cloudera" sublabel={`${clouderaTopics.filter((t) => studiedTopics[t.slug]).length}/${clouderaTopics.length} topics`} />
            <ProgressRing percent={javaPct} label="Java" sublabel={`${javaTopics.filter((t) => studiedTopics[t.slug]).length}/${javaTopics.length} topics`} />
            <ProgressRing percent={dsPct} label="Data Structures" sublabel={`${dsTopics.filter((t) => studiedTopics[t.slug]).length}/${dsTopics.length} topics`} />
            <ProgressRing percent={leetcodePct} label="LeetCode" sublabel={`${problems.filter((p) => problemStatuses[p.id] === "done").length}/${problems.length} solved`} />
          </div>
        </CardContent>
      </Card>

      {/* Overall Progress */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-3xl font-bold">{Math.round(overallTopicsPct)}%</p>
            <p className="text-sm text-muted-foreground">Topics Studied</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-3xl font-bold">{Math.round(leetcodePct)}%</p>
            <p className="text-sm text-muted-foreground">Problems Solved</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-3xl font-bold">{Math.round(tasksPct)}%</p>
            <p className="text-sm text-muted-foreground">Schedule Tasks Done</p>
          </CardContent>
        </Card>
      </div>

      {/* Today's Focus */}
      {todaySchedule && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <span>📌</span>
              Today&apos;s Focus: {todaySchedule.focus}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {todaySchedule.tasks.map((task) => (
                <div key={task.id} className="flex items-center gap-2 text-sm">
                  <span>{taskStatuses[task.id] ? "✅" : "⬜"}</span>
                  {task.topicSlug ? (
                    <Link href={`/topics/${task.topicSlug}`} className="hover:underline">
                      {task.label}
                    </Link>
                  ) : (
                    <span>{task.label}</span>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-4">
              <Link
                href="/schedule"
                className="text-sm font-medium text-primary hover:underline"
              >
                View full study plan →
              </Link>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Links */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Link href="/schedule">
          <Card className="hover:bg-accent/50 transition-colors cursor-pointer">
            <CardContent className="p-4 flex items-center gap-3">
              <span className="text-2xl">📅</span>
              <div>
                <p className="font-medium text-sm">Study Plan</p>
                <p className="text-xs text-muted-foreground">Day-by-day roadmap</p>
              </div>
            </CardContent>
          </Card>
        </Link>
        <Link href="/topics">
          <Card className="hover:bg-accent/50 transition-colors cursor-pointer">
            <CardContent className="p-4 flex items-center gap-3">
              <span className="text-2xl">📚</span>
              <div>
                <p className="font-medium text-sm">Topics</p>
                <p className="text-xs text-muted-foreground">{topics.length} topics to study</p>
              </div>
            </CardContent>
          </Card>
        </Link>
        <Link href="/problems">
          <Card className="hover:bg-accent/50 transition-colors cursor-pointer">
            <CardContent className="p-4 flex items-center gap-3">
              <span className="text-2xl">💻</span>
              <div>
                <p className="font-medium text-sm">LeetCode Tracker</p>
                <p className="text-xs text-muted-foreground">{problems.length} problems to solve</p>
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  );
}

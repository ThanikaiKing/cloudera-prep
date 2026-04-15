export type ProblemStatus = "todo" | "review" | "done";

interface ProgressState {
  topicsStudied: Record<string, boolean>;
  problemStatuses: Record<string, ProblemStatus>;
  scheduleTasks: Record<string, boolean>;
  startDate: string;
}

const STORAGE_KEY = "cloudera-prep-progress";

function getDefault(): ProgressState {
  return {
    topicsStudied: {},
    problemStatuses: {},
    scheduleTasks: {},
    startDate: new Date().toISOString().split("T")[0],
  };
}

function load(): ProgressState {
  if (typeof window === "undefined") return getDefault();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const state = getDefault();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return state;
    }
    return JSON.parse(raw) as ProgressState;
  } catch {
    return getDefault();
  }
}

function save(state: ProgressState) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function getStartDate(): string {
  return load().startDate;
}

export function isTopicStudied(slug: string): boolean {
  return load().topicsStudied[slug] ?? false;
}

export function toggleTopic(slug: string): boolean {
  const state = load();
  const next = !state.topicsStudied[slug];
  state.topicsStudied[slug] = next;
  save(state);
  return next;
}

export function getStudiedTopics(): Record<string, boolean> {
  return load().topicsStudied;
}

export function getProblemStatus(id: string): ProblemStatus {
  return load().problemStatuses[id] ?? "todo";
}

export function cycleProblemStatus(id: string): ProblemStatus {
  const state = load();
  const current = state.problemStatuses[id] ?? "todo";
  const next: ProblemStatus =
    current === "todo" ? "review" : current === "review" ? "done" : "todo";
  state.problemStatuses[id] = next;
  save(state);
  return next;
}

export function getAllProblemStatuses(): Record<string, ProblemStatus> {
  return load().problemStatuses;
}

export function isTaskDone(taskId: string): boolean {
  return load().scheduleTasks[taskId] ?? false;
}

export function toggleTask(taskId: string): boolean {
  const state = load();
  const next = !state.scheduleTasks[taskId];
  state.scheduleTasks[taskId] = next;
  save(state);
  return next;
}

export function getAllTaskStatuses(): Record<string, boolean> {
  return load().scheduleTasks;
}

export function resetAll() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}

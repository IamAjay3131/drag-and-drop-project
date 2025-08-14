// utils/localStorage.ts
import { ITask } from "../models/IDrag&Drop";

const TASKS_KEY = "tasks";

export const getTask = (): ITask[] => {
  const data = localStorage.getItem(TASKS_KEY);
  try {
    const parsed = JSON.parse(data || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const saveTask = (tasks: ITask[]) => {
  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
};

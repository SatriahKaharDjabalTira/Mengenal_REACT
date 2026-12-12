import { useContext } from "react";
import { TasksContext } from "../context/tasksContext";

export function useTasks() {
  const ctx = useContext(TasksContext);
  if (!ctx) throw new Error("useTasks harus dipakai di dalam TasksProvider");
  return ctx;
}

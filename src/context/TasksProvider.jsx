import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { taskService } from "../services/taskService";
import { TasksContext } from "./tasksContext";

export function TasksProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const tasksRef = useRef([]);

  const apply = useCallback((next) => {
    tasksRef.current = next;
    setTasks(next);
  }, []);

  const fail = useCallback((err) => {
    setError(err instanceof Error ? err.message : String(err));
  }, []);

  useEffect(() => {
    const controller = { cancelled: false };

    taskService
      .getAll()
      .then((data) => {
        if (!controller.cancelled) apply(data);
      })
      .catch((err) => {
        if (!controller.cancelled) fail(err);
      })
      .finally(() => {
        if (!controller.cancelled) setLoading(false);
      });

    return () => {
      controller.cancelled = true;
    };
  }, [apply, fail]);

  const addTask = useCallback(
    async (draft) => {
      try {
        const task = await taskService.create(draft);
        apply([task, ...tasksRef.current]);
        return task;
      } catch (err) {
        fail(err);
        return null;
      }
    },
    [apply, fail]
  );

  const updateTask = useCallback(
    async (id, patch) => {
      try {
        const updated = await taskService.update(id, patch);
        apply(tasksRef.current.map((task) => (task.id === id ? updated : task)));
        return updated;
      } catch (err) {
        fail(err);
        return null;
      }
    },
    [apply, fail]
  );

  const toggleTask = useCallback(
    async (id) => {
      const current = tasksRef.current.find((task) => task.id === id);
      if (!current) return;
      await updateTask(id, { done: !current.done });
    },
    [updateTask]
  );

  const deleteTask = useCallback(
    async (id) => {
      try {
        await taskService.remove(id);
        apply(tasksRef.current.filter((task) => task.id !== id));
      } catch (err) {
        fail(err);
      }
    },
    [apply, fail]
  );

  const clearCompleted = useCallback(async () => {
    try {
      const remaining = await taskService.clearCompleted();
      apply(remaining);
    } catch (err) {
      fail(err);
    }
  }, [apply, fail]);

  const resetTasks = useCallback(async () => {
    try {
      const data = await taskService.reset();
      apply(data);
    } catch (err) {
      fail(err);
    }
  }, [apply, fail]);

  const value = useMemo(
    () => ({
      tasks,
      loading,
      error,
      clearError: () => setError(null),
      addTask,
      updateTask,
      toggleTask,
      deleteTask,
      clearCompleted,
      resetTasks,
    }),
    [
      tasks,
      loading,
      error,
      addTask,
      updateTask,
      toggleTask,
      deleteTask,
      clearCompleted,
      resetTasks,
    ]
  );

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
}

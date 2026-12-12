import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { taskService } from "../services/taskService";
import { TasksContext } from "./tasksContext";

export function TasksProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const tasksRef = useRef([]);

  useEffect(() => {
    const controller = { cancelled: false };
    taskService.getAll().then((data) => {
      if (controller.cancelled) return;
      tasksRef.current = data;
      setTasks(data);
      setLoading(false);
    });
    return () => {
      controller.cancelled = true;
    };
  }, []);

  const commit = useCallback((next) => {
    tasksRef.current = next;
    setTasks(next);
    taskService.saveAll(next);
  }, []);

  const addTask = useCallback(
    (draft) => {
      const task = {
        id: crypto.randomUUID(),
        title: "",
        category: "Project",
        priority: "medium",
        dueDate: "",
        notes: "",
        done: false,
        createdAt: Date.now(),
        ...draft,
      };
      commit([task, ...tasksRef.current]);
      return task;
    },
    [commit]
  );

  const updateTask = useCallback(
    (id, patch) => {
      commit(
        tasksRef.current.map((task) =>
          task.id === id ? { ...task, ...patch } : task
        )
      );
    },
    [commit]
  );

  const toggleTask = useCallback(
    (id) => {
      commit(
        tasksRef.current.map((task) =>
          task.id === id ? { ...task, done: !task.done } : task
        )
      );
    },
    [commit]
  );

  const deleteTask = useCallback(
    (id) => {
      commit(tasksRef.current.filter((task) => task.id !== id));
    },
    [commit]
  );

  const clearCompleted = useCallback(() => {
    commit(tasksRef.current.filter((task) => !task.done));
  }, [commit]);

  const resetTasks = useCallback(() => {
    taskService.reset().then((data) => {
      tasksRef.current = data;
      setTasks(data);
    });
  }, []);

  const value = useMemo(
    () => ({
      tasks,
      loading,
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

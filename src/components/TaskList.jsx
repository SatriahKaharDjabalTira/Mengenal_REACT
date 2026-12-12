import TaskItem from "./TaskItem";

export default function TaskList({ tasks, emptyText = "Tidak ada tugas ditemukan." }) {
  if (tasks.length === 0) {
    return <p className="empty">{emptyText}</p>;
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  );
}

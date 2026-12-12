import { useMemo } from "react";
import { Link } from "react-router-dom";
import { useTasks } from "../hooks/useTasks";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import { isOverdue } from "../utils/date";

export default function Dashboard() {
  const { tasks, addTask } = useTasks();

  const stats = useMemo(() => {
    const completed = tasks.filter((task) => task.done).length;
    const overdue = tasks.filter(isOverdue).length;
    return {
      total: tasks.length,
      pending: tasks.length - completed,
      completed,
      overdue,
    };
  }, [tasks]);

  const recent = useMemo(() => {
    const priorityRank = { high: 0, medium: 1, low: 2 };
    return [...tasks]
      .sort((a, b) => {
        if (a.done !== b.done) return a.done ? 1 : -1;
        return (
          (priorityRank[a.priority] ?? 1) - (priorityRank[b.priority] ?? 1)
        );
      })
      .slice(0, 5);
  }, [tasks]);

  return (
    <>
      <PageHeader
        eyebrow="SELAMAT DATANG KEMBALI 👋"
        title="Dashboard"
        subtitle="Kelola pekerjaanmu dengan lebih mudah."
      >
        <div className="date">📅 TaskFlow Workspace</div>
      </PageHeader>

      <section className="stats">
        <StatCard
          tone="purple"
          label="Total Tugas"
          value={stats.total}
          caption="Semua pekerjaan"
        />
        <StatCard
          tone="blue"
          label="Sedang Dikerjakan"
          value={stats.pending}
          caption="Tugas belum selesai"
        />
        <StatCard
          tone="green"
          label="Selesai"
          value={stats.completed}
          caption="Tugas telah selesai"
        />
        <StatCard
          tone="red"
          label="Terlambat"
          value={stats.overdue}
          caption="Lewat tenggat waktu"
        />
      </section>

      <section className="task-section">
        <div className="task-header">
          <div>
            <h2>Tambah Tugas Cepat</h2>
            <p>Catat pekerjaan barumu di sini.</p>
          </div>
        </div>

        <TaskForm onSubmit={addTask} />

        <div className="section-heading">
          <div>
            <h2>Daftar Tugas</h2>
            <p>Prioritas yang perlu kamu selesaikan.</p>
          </div>
          <Link className="link-btn" to="/tasks">
            Lihat semua →
          </Link>
        </div>

        <TaskList tasks={recent} emptyText="Belum ada tugas. Yuk mulai!" />
      </section>
    </>
  );
}

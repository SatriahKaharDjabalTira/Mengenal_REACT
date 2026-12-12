import { useMemo, useState } from "react";
import { useTasks } from "../hooks/useTasks";
import PageHeader from "../components/PageHeader";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import FilterBar from "../components/FilterBar";

const initialFilters = {
  search: "",
  status: "all",
  category: "all",
  priority: "all",
};

const priorityRank = { high: 0, medium: 1, low: 2 };

export default function Tasks() {
  const { tasks, addTask, clearCompleted } = useTasks();
  const [filters, setFilters] = useState(initialFilters);
  const [sort, setSort] = useState("created");

  function updateFilters(patch) {
    setFilters((prev) => ({ ...prev, ...patch }));
  }

  const visibleTasks = useMemo(() => {
    const keyword = filters.search.trim().toLowerCase();

    const filtered = tasks.filter((task) => {
      if (keyword && !task.title.toLowerCase().includes(keyword)) return false;
      if (filters.status === "active" && task.done) return false;
      if (filters.status === "done" && !task.done) return false;
      if (filters.category !== "all" && task.category !== filters.category)
        return false;
      if (filters.priority !== "all" && task.priority !== filters.priority)
        return false;
      return true;
    });

    return filtered.sort((a, b) => {
      if (sort === "priority") {
        return (priorityRank[a.priority] ?? 1) - (priorityRank[b.priority] ?? 1);
      }
      if (sort === "due") {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return a.dueDate.localeCompare(b.dueDate);
      }
      return b.createdAt - a.createdAt;
    });
  }, [tasks, filters, sort]);

  const completedCount = tasks.filter((task) => task.done).length;

  return (
    <>
      <PageHeader
        eyebrow="PRODUKTIVITAS"
        title="Semua Tugas"
        subtitle="Kelola semua aktivitasmu di sini."
      >
        <div className="date">{tasks.length} tugas total</div>
      </PageHeader>

      <section className="task-section">
        <div className="task-header">
          <div>
            <h2>Tambah Tugas</h2>
            <p>Isi detail pekerjaan baru kamu.</p>
          </div>
        </div>

        <TaskForm onSubmit={addTask} variant="stacked" />

        <FilterBar value={filters} onChange={updateFilters} />

        <div className="section-heading">
          <div>
            <h2>Daftar Tugas</h2>
            <p>
              Menampilkan {visibleTasks.length} dari {tasks.length} tugas.
            </p>
          </div>

          <div className="section-actions">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label="Urutkan"
            >
              <option value="created">Terbaru</option>
              <option value="priority">Prioritas</option>
              <option value="due">Tenggat</option>
            </select>

            <button
              type="button"
              className="ghost"
              onClick={clearCompleted}
              disabled={completedCount === 0}
            >
              Hapus selesai ({completedCount})
            </button>
          </div>
        </div>

        <TaskList
          tasks={visibleTasks}
          emptyText="Tidak ada tugas yang cocok dengan filter."
        />
      </section>
    </>
  );
}

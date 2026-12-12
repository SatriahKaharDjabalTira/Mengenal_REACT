import { useMemo, useState } from "react";
import { useTasks } from "../hooks/useTasks";
import PageHeader from "../components/PageHeader";
import TaskList from "../components/TaskList";
import { toDateKey, todayKey } from "../utils/date";

const WEEKDAYS = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];

function buildMonthCells(cursor) {
  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const firstDay = new Date(year, month, 1);
  const leading = (firstDay.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells = [];
  for (let i = 0; i < leading; i += 1) cells.push(null);
  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push(new Date(year, month, day));
  }
  return cells;
}

export default function Calendar() {
  const { tasks } = useTasks();
  const [cursor, setCursor] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [selected, setSelected] = useState(todayKey());

  const cells = useMemo(() => buildMonthCells(cursor), [cursor]);

  const tasksByDate = useMemo(() => {
    const map = {};
    for (const task of tasks) {
      if (!task.dueDate) continue;
      (map[task.dueDate] ??= []).push(task);
    }
    return map;
  }, [tasks]);

  const monthLabel = cursor.toLocaleDateString("id-ID", {
    month: "long",
    year: "numeric",
  });

  const selectedTasks = tasksByDate[selected] ?? [];
  const selectedLabel = selected
    ? new Date(selected).toLocaleDateString("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";

  function shiftMonth(delta) {
    setCursor((prev) => new Date(prev.getFullYear(), prev.getMonth() + delta, 1));
  }

  return (
    <>
      <PageHeader
        eyebrow="JADWAL"
        title="Kalender"
        subtitle="Lihat tugas berdasarkan tenggat waktu."
      >
        <div className="date">📅 {monthLabel}</div>
      </PageHeader>

      <section className="task-section">
        <div className="calendar-toolbar">
          <button type="button" className="ghost" onClick={() => shiftMonth(-1)}>
            ← Sebelumnya
          </button>
          <h2 className="calendar-title">{monthLabel}</h2>
          <button type="button" className="ghost" onClick={() => shiftMonth(1)}>
            Berikutnya →
          </button>
        </div>

        <div className="calendar-grid">
          {WEEKDAYS.map((day) => (
            <div key={day} className="calendar-weekday">
              {day}
            </div>
          ))}

          {cells.map((date, index) => {
            if (!date) return <div key={`blank-${index}`} className="calendar-cell blank" />;

            const key = toDateKey(date);
            const dayTasks = tasksByDate[key] ?? [];
            const today = key === todayKey();
            const isSelected = key === selected;

            return (
              <button
                key={key}
                type="button"
                className={`calendar-cell${today ? " today" : ""}${
                  isSelected ? " selected" : ""
                }`}
                onClick={() => setSelected(key)}
              >
                <span className="calendar-day">{date.getDate()}</span>
                {dayTasks.length > 0 && (
                  <span className="calendar-dots">
                    {dayTasks.slice(0, 3).map((task) => (
                      <span
                        key={task.id}
                        className={`dot${task.done ? " done" : ""} ${
                          task.priority
                        }`}
                      />
                    ))}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="section-heading">
          <div>
            <h2>Tugas pada {selectedLabel || "-"}</h2>
            <p>{selectedTasks.length} tugas dijadwalkan.</p>
          </div>
        </div>

        <TaskList
          tasks={selectedTasks}
          emptyText="Tidak ada tugas pada tanggal ini."
        />
      </section>
    </>
  );
}

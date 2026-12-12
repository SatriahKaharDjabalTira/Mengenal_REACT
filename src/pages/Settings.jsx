import { useTasks } from "../hooks/useTasks";
import { useTheme } from "../hooks/useTheme";
import PageHeader from "../components/PageHeader";

export default function Settings() {
  const { theme, setTheme } = useTheme();
  const { tasks, resetTasks } = useTasks();

  const completed = tasks.filter((task) => task.done).length;

  function handleReset() {
    if (
      window.confirm(
        "Kembalikan semua tugas ke contoh awal? Data saat ini akan hilang."
      )
    ) {
      resetTasks();
    }
  }

  return (
    <>
      <PageHeader
        eyebrow="PREFERENSI"
        title="Pengaturan"
        subtitle="Sesuaikan tampilan dan kelola datamu."
      >
        <div className="date">⚙ TaskFlow Settings</div>
      </PageHeader>

      <section className="settings-grid">
        <div className="settings-card">
          <h2>Tampilan</h2>
          <p className="settings-desc">Pilih tema yang paling nyaman.</p>

          <div className="theme-options">
            <button
              type="button"
              className={theme === "light" ? "theme-option active" : "theme-option"}
              onClick={() => setTheme("light")}
            >
              ☀ Terang
            </button>
            <button
              type="button"
              className={theme === "dark" ? "theme-option active" : "theme-option"}
              onClick={() => setTheme("dark")}
            >
              ☾ Gelap
            </button>
          </div>
        </div>

        <div className="settings-card">
          <h2>Ringkasan Data</h2>
          <p className="settings-desc">Semua data tersimpan lokal di browser.</p>

          <ul className="settings-list">
            <li>
              <span>Total tugas</span>
              <strong>{tasks.length}</strong>
            </li>
            <li>
              <span>Selesai</span>
              <strong>{completed}</strong>
            </li>
            <li>
              <span>Belum selesai</span>
              <strong>{tasks.length - completed}</strong>
            </li>
          </ul>

          <button type="button" className="danger-btn" onClick={handleReset}>
            Reset ke data contoh
          </button>
        </div>

        <div className="settings-card">
          <h2>Profil</h2>
          <p className="settings-desc">Informasi akun workspace.</p>

          <div className="settings-profile">
            <div className="avatar">A</div>
            <div>
              <strong>Admin</strong>
              <small>Administrator · TaskFlow Workspace</small>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

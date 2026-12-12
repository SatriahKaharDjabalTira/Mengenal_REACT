import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import { useTasks } from "../hooks/useTasks";

export default function Layout() {
  const { error, clearError } = useTasks();

  return (
    <div className="app">
      <Sidebar />
      <main className="main">
        {error && (
          <div className="error-banner" role="alert">
            <span>{error}</span>
            <button type="button" onClick={clearError} aria-label="Tutup pesan">
              ✕
            </button>
          </div>
        )}
        <Outlet />
        <footer>© 2026 TaskFlow. Manage your day, achieve your goals.</footer>
      </main>
    </div>
  );
}

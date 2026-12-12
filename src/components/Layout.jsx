import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

export default function Layout() {
  return (
    <div className="app">
      <Sidebar />
      <main className="main">
        <Outlet />
        <footer>© 2026 TaskFlow. Manage your day, achieve your goals.</footer>
      </main>
    </div>
  );
}

import { NavLink } from "react-router-dom";
import { useTheme } from "../hooks/useTheme";

const links = [
  { to: "/", label: "Dashboard", icon: "▦", end: true },
  { to: "/tasks", label: "Semua Tugas", icon: "✓" },
  { to: "/calendar", label: "Kalender", icon: "◷" },
  { to: "/settings", label: "Pengaturan", icon: "⚙" },
];

export default function Sidebar() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <aside className="sidebar">
      <h2>✦ TaskFlow</h2>

      <p className="menu-label">MENU UTAMA</p>
      <nav className="nav">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) =>
              isActive ? "menu active" : "menu"
            }
            title={link.label}
          >
            <span className="menu-icon">{link.icon}</span>
            <span className="menu-text">{link.label}</span>
          </NavLink>
        ))}
      </nav>

      <button className="theme-toggle" onClick={toggleTheme} type="button">
        <span className="menu-icon">{isDark ? "☀" : "☾"}</span>
        <span className="menu-text">{isDark ? "Mode Terang" : "Mode Gelap"}</span>
      </button>

      <div className="profile">
        <div className="avatar">A</div>
        <div className="profile-text">
          <strong>Admin</strong>
          <small>Administrator</small>
        </div>
      </div>
    </aside>
  );
}

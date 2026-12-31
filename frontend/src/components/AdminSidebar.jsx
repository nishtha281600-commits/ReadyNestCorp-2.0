import { NavLink, Link } from "react-router-dom";
import "./AdminSidebar.css";

const adminMenu = [
  { label: "Dashboard", icon: "▦", path: "/admin" },
  { label: "Students", icon: "♙", path: "/admin/students" },
  { label: "Internship Batches", icon: "▣", path: "/admin/batches" },
  { label: "Weekly Calendar", icon: "▤", path: "/admin/calendar" },
  { label: "Attendance", icon: "✓", path: "/admin/attendance" },
  { label: "Projects", icon: "◈", path: "/admin/projects" },
  { label: "Learning Resources", icon: "▥", path: "/admin/resources" },
  { label: "Announcements", icon: "♧", path: "/admin/announcements" },
  { label: "Review Assignments", icon: "☆", path: "/admin/reviews" },
  { label: "Settings", icon: "⚙", path: "/admin/settings" },
];

function AdminSidebar() {
  return (
    <aside className="admin-sidebar">
      <Link to="/" className="admin-sidebar-brand">
        <span className="admin-brand-icon">R</span>
        <span>
          ReadyNest<span className="admin-brand-accent">Corp.</span>
        </span>
      </Link>

      <div className="admin-sidebar-label">
        ADMIN WORKSPACE
      </div>

      <nav className="admin-sidebar-menu">
        {adminMenu.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end
            className={({ isActive }) =>
              `admin-sidebar-link ${isActive ? "active" : ""}`
            }
          >
            <span className="admin-menu-icon">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="admin-sidebar-bottom">
        <div className="admin-sidebar-user">
          <div className="admin-user-avatar">AM</div>

          <div>
            <strong>Admin / Mentor</strong>
            <span>Platform Management</span>
          </div>
        </div>

        <Link to="/login" className="admin-sidebar-logout">
          Sign Out ↗
        </Link>
      </div>
    </aside>
  );
}

export default AdminSidebar;
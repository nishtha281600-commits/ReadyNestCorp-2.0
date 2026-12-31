import { NavLink, Link } from "react-router-dom";
import "./Sidebar.css";

const menuItems = [
  { label: "Dashboard", icon: "▦", path: "/student" },
  { label: "Weekly Calendar", icon: "▣", path: "/student/calendar" },
  { label: "My Projects", icon: "◈", path: "/student/projects" },
  { label: "Attendance", icon: "✓", path: "/student/attendance" },
  { label: "Learning Resources", icon: "▤", path: "/student/resources" },
  { label: "Reviews & Feedback", icon: "☆", path: "/student/reviews" },
  { label: "Notifications", icon: "♧", path: "/student/notifications" },
  { label: "Profile & Settings", icon: "⚙", path: "/student/profile" },
  { label: "Announcements",icon: "♧",path: "/student/announcements",},
];

function Sidebar() {
  return (
    <aside className="dashboard-sidebar">
      <Link to="/" className="sidebar-brand">
        <span className="sidebar-brand-icon">R</span>
        <span>
          ReadyNest<span>Corp.</span>
        </span>
      </Link>

      <div className="sidebar-section-label">WORKSPACE</div>

      <nav className="sidebar-menu">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""}`
            }
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-user">
          <div className="sidebar-avatar">NS</div>

          <div>
            <strong>Student</strong>
            <span>Intern Workspace</span>
          </div>
        </div>

        <Link to="/login" className="sidebar-logout">
          Sign Out ↗
        </Link>
      </div>
    </aside>
  );
}

export default Sidebar;
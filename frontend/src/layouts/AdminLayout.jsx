import AdminSidebar from "../components/AdminSidebar";
import "./AdminLayout.css";

function AdminLayout({ children, title = "Admin Dashboard" }) {
  return (
    <div className="admin-layout">
      <AdminSidebar />

      <div className="admin-main">
        <header className="admin-header">
          <div>
            <span className="admin-header-label">
              PLATFORM MANAGEMENT
            </span>

            <h2>{title}</h2>
          </div>

          <div className="admin-header-actions">
            <span className="admin-header-subtitle">
              Internship Overview
            </span>

            <button
              type="button"
              className="admin-header-notification"
              aria-label="Notifications"
            >
              ♧
            </button>

            <div className="admin-header-avatar">AM</div>
          </div>
        </header>

        <main className="admin-content">
          {children}
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
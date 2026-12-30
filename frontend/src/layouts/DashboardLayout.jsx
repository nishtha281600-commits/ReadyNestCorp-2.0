import Sidebar from "../components/Sidebar";
import "./DashboardLayout.css";

function DashboardLayout({ children }) {
  return (
    <div className="dashboard-layout">
      <Sidebar />

      <div className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <span className="dashboard-header-label">
              INTERNSHIP WORKSPACE
            </span>
            <h2>Student Dashboard</h2>
          </div>

          <div className="dashboard-header-actions">
            <span className="dashboard-header-date">
              Your learning journey
            </span>

            <button
              type="button"
              className="dashboard-notification"
              aria-label="Notifications"
            >
              ♧
            </button>

            <div className="dashboard-header-avatar">NS</div>
          </div>
        </header>

        <main className="dashboard-content">{children}</main>
      </div>
    </div>
  );
}

export default DashboardLayout;
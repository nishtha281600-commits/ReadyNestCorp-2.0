import AdminLayout from "../layouts/AdminLayout";
import "./AdminDashboard.css";

const stats = [
  {
    label: "Total Students",
    value: "48",
    detail: "Active interns",
  },
  {
    label: "Internship Batches",
    value: "3",
    detail: "Active batches",
  },
  {
    label: "Project Submissions",
    value: "32",
    detail: "Across all batches",
  },
  {
    label: "Pending Reviews",
    value: "12",
    detail: "Awaiting evaluation",
  },
];

const recentActivity = [
  {
    student: "Student A",
    activity: "Submitted Week 2 Project",
    status: "Submitted",
  },
  {
    student: "Student B",
    activity: "Week 1 Project Reviewed",
    status: "Reviewed",
  },
  {
    student: "Student C",
    activity: "Joined Internship Batch",
    status: "Active",
  },
];

function AdminDashboard() {
  return (
    <AdminLayout title="Admin / Mentor Dashboard">
      <section className="admin-welcome">
        <div>
          <span className="admin-eyebrow">
            YOUR MANAGEMENT WORKSPACE
          </span>

          <h1>
            Welcome back,
            <span> Admin.</span>
          </h1>

          <p>
            Manage internship programs, monitor student
            progress, and keep everything organized.
          </p>
        </div>

        <div className="admin-welcome-badge">
          PLATFORM STATUS
          <strong>ACTIVE</strong>
        </div>
      </section>

      <section className="admin-stats">
        {stats.map((stat) => (
          <div className="admin-stat-card" key={stat.label}>
            <span>{stat.label}</span>
            <h2>{stat.value}</h2>
            <p>{stat.detail}</p>
          </div>
        ))}
      </section>

      <section className="admin-dashboard-grid">
        <div className="admin-panel">
          <div className="admin-panel-header">
            <div>
              <span>INTERNSHIP ACTIVITY</span>
              <h3>Recent Student Activity</h3>
            </div>

            <span>↗</span>
          </div>

          <div className="admin-activity-list">
            {recentActivity.map((item, index) => (
              <div className="admin-activity" key={index}>
                <div className="admin-activity-avatar">
                  {item.student.charAt(0)}
                </div>

                <div className="admin-activity-info">
                  <strong>{item.student}</strong>
                  <p>{item.activity}</p>
                </div>

                <span className="admin-activity-status">
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="admin-panel">
          <div className="admin-panel-header">
            <div>
              <span>QUICK OVERVIEW</span>
              <h3>Management Summary</h3>
            </div>

            <span>↗</span>
          </div>

          <div className="admin-summary-list">
            <div>
              <span>Student Enrollment</span>
              <strong>48 Students</strong>
            </div>

            <div>
              <span>Active Internship Programs</span>
              <strong>3 Programs</strong>
            </div>

            <div>
              <span>Pending Project Reviews</span>
              <strong>12 Reviews</strong>
            </div>

            <div>
              <span>Platform Status</span>
              <strong>Operational</strong>
            </div>
          </div>
        </div>
      </section>
    </AdminLayout>
  );
}

export default AdminDashboard;
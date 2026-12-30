import DashboardLayout from "../layouts/DashboardLayout";
import "./StudentDashboard.css";

const stats = [
  {
    label: "Current Week",
    value: "Week 2",
    detail: "Internship Progress",
  },
  {
    label: "Total XP",
    value: "7 XP",
    detail: "Keep building",
  },
  {
    label: "Attendance",
    value: "100%",
    detail: "4 / 4 sessions",
  },
  {
    label: "Projects",
    value: "1",
    detail: "Submitted",
  },
];

function StudentDashboard() {
  return (
    <DashboardLayout>
      <section className="student-welcome">
        <div>
          <span className="student-eyebrow">
            YOUR INTERNSHIP JOURNEY
          </span>

          <h1>
            Welcome back,
            <span> Student.</span>
          </h1>

          <p>
            Stay focused, track your progress, and make
            every week count.
          </p>
        </div>

        <div className="student-week-badge">
          WINTER INTERNSHIP
          <strong>WEEK 02</strong>
        </div>
      </section>

      <section className="student-stats">
        {stats.map((stat) => (
          <div className="student-stat-card" key={stat.label}>
            <span>{stat.label}</span>
            <h2>{stat.value}</h2>
            <p>{stat.detail}</p>
          </div>
        ))}
      </section>

      <section className="student-dashboard-grid">
        <div className="student-panel">
          <div className="student-panel-header">
            <div>
              <span>YOUR PROGRESS</span>
              <h3>Weekly Internship Journey</h3>
            </div>
            <span>02 / 08</span>
          </div>

          <div className="student-progress-track">
            <div className="student-progress-fill"></div>
          </div>

          <div className="student-weeks">
            {Array.from({ length: 8 }, (_, index) => (
              <div
                key={index}
                className={`student-week ${
                  index === 0 ? "completed" : ""
                } ${index === 1 ? "current" : ""}`}
              >
                W{index + 1}
              </div>
            ))}
          </div>
        </div>

        <div className="student-panel student-review-panel">
          <div className="student-panel-header">
            <div>
              <span>LATEST REVIEW</span>
              <h3>Week 1 Project</h3>
            </div>
            <span>↗</span>
          </div>

          <div className="student-review-score">
            7<span>/10</span>
          </div>

          <p>
            Your first project has been evaluated.
            Keep improving and building your skills.
          </p>

          <button type="button">View Feedback ↗</button>
        </div>
      </section>
    </DashboardLayout>
  );
}

export default StudentDashboard;
import { useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import "./MyProjects.css";

const projects = [
  {
    id: 1,
    week: 1,
    title: "Full Stack Development",
    description: "Project planning, UI prototype, database design and REST API.",
    requirements: [
      "Project planning document",
      "GitHub repository setup",
      "UI wireframes and database design",
      "Frontend prototype",
      "First REST API",
    ],
    score: 7,
    feedback: "Week 1 project evaluated. Continue improving your work.",
  },
  {
    id: 2,
    week: 2,
    title: "ReadyNestCorp Corporate App",
    description: "Build a modern internship management web application.",
    requirements: [
      "Corporate website",
      "Role-based login",
      "Student and mentor dashboards",
      "Project management features",
      "Backend and database integration",
      "Live deployment",
    ],
    score: null,
    feedback: null,
  },
  ...Array.from({ length: 6 }, (_, index) => ({
    id: index + 3,
    week: index + 3,
    title: `Week ${index + 3} Project`,
    description: "Project details will be announced by your mentor.",
    requirements: [],
    score: null,
    feedback: null,
  })),
];

function MyProjects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [submissions, setSubmissions] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("readynest_submissions") || "{}"
      );
    } catch {
      return {};
    }
  });

  const [formData, setFormData] = useState({
    github: "",
    live: "",
    notes: "",
  });

  const [message, setMessage] = useState("");

  const openSubmission = (project) => {
    setSelectedProject(project);
    setMessage("");

    const existing = submissions[project.id];

    setFormData({
      github: existing?.github || "",
      live: existing?.live || "",
      notes: existing?.notes || "",
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!selectedProject) return;

    const updated = {
      ...submissions,
      [selectedProject.id]: {
        ...formData,
        submittedAt: new Date().toISOString(),
        status: "Submitted",
      },
    };

    setSubmissions(updated);

    localStorage.setItem(
      "readynest_submissions",
      JSON.stringify(updated)
    );

    setMessage("Project saved locally! Backend submission is pending.");
    setSelectedProject(null);
  };

  return (
    <DashboardLayout>
      <section className="projects-page">
        <div className="projects-intro">
          <div>
            <span className="projects-label">
              YOUR WEEKLY WORK
            </span>

            <h1>My Projects</h1>

            <p>
              Track your weekly projects, submit your work,
              and review your progress.
            </p>
          </div>

          <div className="projects-summary">
            <span>INTERNSHIP PROJECTS</span>
            <strong>08 WEEKS</strong>
          </div>
        </div>

        {message && (
          <div className="projects-message" role="status">
            {message}
          </div>
        )}

        <div className="projects-grid">
          {projects.map((project) => {
            const submission = submissions[project.id];

            const status = project.score !== null
              ? "Reviewed"
              : submission
              ? "Submitted"
              : "Pending";

            return (
              <article className="project-card" key={project.id}>
                <div className="project-card-top">
                  <span>WEEK {String(project.week).padStart(2, "0")}</span>

                  <span className={`project-status ${status.toLowerCase()}`}>
                    {status}
                  </span>
                </div>

                <h2>{project.title}</h2>
                <p>{project.description}</p>

                <div className="project-requirements">
                  <h3>Project Requirements</h3>

                  {project.requirements.length ? (
                    <ul>
                      {project.requirements.map((requirement) => (
                        <li key={requirement}>{requirement}</li>
                      ))}
                    </ul>
                  ) : (
                    <p>Requirements coming soon.</p>
                  )}
                </div>

                {project.score !== null && (
                  <div className="project-review">
                    <span>PROJECT SCORE</span>
                    <strong>{project.score}/10</strong>
                    <p>{project.feedback}</p>
                  </div>
                )}

                {submission && (
                  <div className="project-submission-info">
                    <span>Saved locally</span>
                    <p>
                      {new Date(submission.submittedAt).toLocaleDateString()}
                    </p>
                  </div>
                )}

                <button
                  type="button"
                  className="project-action"
                  onClick={() => openSubmission(project)}
                  disabled={project.week > 2}
                >
                  {submission ? "Edit Submission ↗" : "Submit Project ↗"}
                </button>
              </article>
            );
          })}
        </div>

        {selectedProject && (
          <div className="project-modal-overlay">
            <div className="project-modal">
              <button
                type="button"
                className="project-modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close submission form"
              >
                ×
              </button>

              <span className="projects-label">
                WEEK {selectedProject.week} SUBMISSION
              </span>

              <h2>{selectedProject.title}</h2>

              <form onSubmit={handleSubmit}>
                <div className="project-field">
                  <label htmlFor="project-github">GitHub Repository URL</label>
                  <input
                    id="project-github"
                    type="url"
                    placeholder="https://github.com/username/project"
                    value={formData.github}
                    onChange={(e) =>
                      setFormData({ ...formData, github: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="project-field">
                  <label htmlFor="project-live">Live Project URL</label>
                  <input
                    id="project-live"
                    type="url"
                    placeholder="https://your-project.vercel.app"
                    value={formData.live}
                    onChange={(e) =>
                      setFormData({ ...formData, live: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="project-field">
                  <label htmlFor="project-notes">Additional Notes</label>
                  <textarea
                    id="project-notes"
                    rows="4"
                    placeholder="Anything you'd like your reviewer to know?"
                    value={formData.notes}
                    onChange={(e) =>
                      setFormData({ ...formData, notes: e.target.value })
                    }
                  />
                </div>

                <button type="submit" className="project-submit">
                  Save Submission ↗
                </button>
              </form>
            </div>
          </div>
        )}
      </section>
    </DashboardLayout>
  );
}

export default MyProjects;
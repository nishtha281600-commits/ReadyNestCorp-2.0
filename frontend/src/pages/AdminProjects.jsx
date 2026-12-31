import { useState } from "react";
import AdminLayout from "../layouts/AdminLayout";
import "./AdminProjects.css";

const initialProjects = [
  {
    id: 1,
    week: 1,
    title: "Full Stack Development",
    description:
      "Project planning, GitHub setup, UI wireframes, database design and REST API.",
    batch: "All Batches",
    deadline: "2026-12-30",
    status: "Published",
    requirements: [
      "Project planning document",
      "GitHub repository setup",
      "UI wireframes and database design",
      "Frontend prototype",
      "First REST API",
    ],
  },
  {
    id: 2,
    week: 2,
    title: "ReadyNestCorp Corporate App",
    description:
      "Build a modern corporate website and internship management application.",
    batch: "All Batches",
    deadline: "2027-01-05",
    status: "Published",
    requirements: [
      "Corporate website",
      "Role-based login",
      "Student and Admin dashboards",
      "Attendance management",
      "Project management",
      "Backend and database integration",
      "Live deployment",
    ],
  },
];

const emptyForm = {
  week: 2,
  title: "",
  description: "",
  batch: "All Batches",
  deadline: "",
  status: "Draft",
  requirements: [],
};

function AdminProjects() {
  const [projects, setProjects] = useState(() => {
    try {
      const saved = localStorage.getItem("readynest_admin_projects");
      return saved ? JSON.parse(saved) : initialProjects;
    } catch {
      return initialProjects;
    }
  });

  const [search, setSearch] = useState("");
  const [weekFilter, setWeekFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [requirementInput, setRequirementInput] = useState("");
  const [message, setMessage] = useState("");

  const saveProjects = (updated) => {
    setProjects(updated);

    localStorage.setItem(
      "readynest_admin_projects",
      JSON.stringify(updated)
    );
  };

  const openCreate = () => {
    setEditingId(null);
    setForm({ ...emptyForm, requirements: [] });
    setRequirementInput("");
    setMessage("");
    setShowModal(true);
  };

  const openEdit = (project) => {
    setEditingId(project.id);

    setForm({
      ...project,
      requirements: [...project.requirements],
    });

    setRequirementInput("");
    setMessage("");
    setShowModal(true);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: name === "week" ? Number(value) : value,
    }));
  };

  const addRequirement = () => {
    const requirement = requirementInput.trim();

    if (!requirement) return;

    setForm((previous) => ({
      ...previous,
      requirements: [...previous.requirements, requirement],
    }));

    setRequirementInput("");
  };

  const removeRequirement = (index) => {
    setForm((previous) => ({
      ...previous,
      requirements: previous.requirements.filter(
        (_, itemIndex) => itemIndex !== index
      ),
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.title.trim() || !form.deadline) {
      setMessage("Please complete all required fields.");
      return;
    }

    const projectData = {
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
      week: Number(form.week),
    };

    const updated =
      editingId !== null
        ? projects.map((project) =>
            project.id === editingId
              ? { ...projectData, id: editingId }
              : project
          )
        : [
            ...projects,
            {
              ...projectData,
              id: Date.now(),
            },
          ];

    saveProjects(updated);
    setShowModal(false);

    setMessage(
      editingId !== null
        ? "Project updated locally."
        : "New project created locally."
    );
  };

  const toggleStatus = (id) => {
    const updated = projects.map((project) =>
      project.id === id
        ? {
            ...project,
            status:
              project.status === "Published"
                ? "Draft"
                : "Published",
          }
        : project
    );

    saveProjects(updated);
    setMessage("Project status updated locally.");
  };

  const deleteProject = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (!confirmed) return;

    saveProjects(
      projects.filter((project) => project.id !== id)
    );

    setMessage("Project deleted locally.");
  };

  const filteredProjects = projects.filter((project) => {
    const query = search.toLowerCase().trim();

    const matchesSearch =
      project.title.toLowerCase().includes(query) ||
      project.description.toLowerCase().includes(query);

    const matchesWeek =
      weekFilter === "All" ||
      Number(project.week) === Number(weekFilter);

    const matchesStatus =
      statusFilter === "All" ||
      project.status === statusFilter;

    return matchesSearch && matchesWeek && matchesStatus;
  });

  const publishedCount = projects.filter(
    (project) => project.status === "Published"
  ).length;

  return (
    <AdminLayout title="Project Management">
      <section className="admin-projects-page">

        <div className="ap-intro">
          <div>
            <span className="ap-label">
              WEEKLY PROJECT MANAGEMENT
            </span>

            <h1>Project Management</h1>

            <p>
              Create, organize and manage weekly internship
              projects and submission requirements.
            </p>
          </div>

          <button
            type="button"
            className="ap-create"
            onClick={openCreate}
          >
            + Create Project
          </button>
        </div>

        {message && (
          <div className="ap-message" role="status">
            {message}
          </div>
        )}

        {/* Statistics */}

        <div className="ap-stats">
          {[
            {
              label: "Total Projects",
              value: projects.length,
            },
            {
              label: "Published",
              value: publishedCount,
            },
            {
              label: "Draft Projects",
              value: projects.length - publishedCount,
            },
            {
              label: "Internship Duration",
              value: "8 Weeks",
            },
          ].map((stat) => (
            <div className="ap-stat" key={stat.label}>
              <span>{stat.label}</span>
              <h2>{stat.value}</h2>
            </div>
          ))}
        </div>

        {/* Filters */}

        <div className="ap-toolbar">
          <input
            type="search"
            placeholder="Search projects..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="Search projects"
          />

          <select
            value={weekFilter}
            onChange={(event) =>
              setWeekFilter(event.target.value)
            }
            aria-label="Filter by week"
          >
            <option value="All">All Weeks</option>

            {Array.from({ length: 8 }, (_, index) => (
              <option key={index + 1} value={index + 1}>
                Week {index + 1}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(event.target.value)
            }
            aria-label="Filter by status"
          >
            <option value="All">All Status</option>
            <option value="Published">Published</option>
            <option value="Draft">Draft</option>
          </select>
        </div>

        {/* Project Cards */}

        <div className="ap-grid">
          {filteredProjects.map((project) => (
            <article className="ap-card" key={project.id}>
              <div className="ap-card-top">
                <span>
                  WEEK {String(project.week).padStart(2, "0")}
                </span>

                <span
                  className={`ap-status ${project.status.toLowerCase()}`}
                >
                  {project.status}
                </span>
              </div>

              <h2>{project.title}</h2>

              <p className="ap-description">
                {project.description}
              </p>

              <div className="ap-details">
                <div>
                  <span>Internship Batch</span>
                  <strong>{project.batch}</strong>
                </div>

                <div>
                  <span>Submission Deadline</span>
                  <strong>{project.deadline}</strong>
                </div>

                <div>
                  <span>Requirements</span>
                  <strong>{project.requirements.length}</strong>
                </div>
              </div>

              <div className="ap-requirements">
                <h3>Project Requirements</h3>

                {project.requirements.length > 0 ? (
                  <ul>
                    {project.requirements.map((requirement, index) => (
                      <li key={index}>{requirement}</li>
                    ))}
                  </ul>
                ) : (
                  <p>No requirements added yet.</p>
                )}
              </div>

              <div className="ap-actions">
                <button
                  type="button"
                  onClick={() => openEdit(project)}
                >
                  Edit Project ↗
                </button>

                <button
                  type="button"
                  className="ap-secondary"
                  onClick={() => toggleStatus(project.id)}
                >
                  {project.status === "Published"
                    ? "Unpublish"
                    : "Publish"}
                </button>

                <button
                  type="button"
                  className="ap-delete"
                  onClick={() => deleteProject(project.id)}
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="ap-empty">
            <h3>No projects found</h3>
            <p>Try another filter or create a new project.</p>
          </div>
        )}

        {/* Create/Edit Modal */}

        {showModal && (
          <div className="ap-modal-overlay">
            <div
              className="ap-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="ap-modal-title"
            >
              <button
                type="button"
                className="ap-modal-close"
                onClick={() => setShowModal(false)}
                aria-label="Close project form"
              >
                ×
              </button>

              <span className="ap-label">
                PROJECT MANAGEMENT
              </span>

              <h2 id="ap-modal-title">
                {editingId !== null
                  ? "Edit Project"
                  : "Create New Project"}
              </h2>

              <form onSubmit={handleSubmit}>
                <div className="ap-field">
                  <label htmlFor="ap-title">
                    Project Title
                  </label>

                  <input
                    id="ap-title"
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    placeholder="Enter project title"
                    required
                  />
                </div>

                <div className="ap-form-row">
                  <div className="ap-field">
                    <label htmlFor="ap-week">
                      Internship Week
                    </label>

                    <select
                      id="ap-week"
                      name="week"
                      value={form.week}
                      onChange={handleChange}
                    >
                      {Array.from({ length: 8 }, (_, index) => (
                        <option
                          key={index + 1}
                          value={index + 1}
                        >
                          Week {index + 1}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="ap-field">
                    <label htmlFor="ap-batch">
                      Internship Batch
                    </label>

                    <select
                      id="ap-batch"
                      name="batch"
                      value={form.batch}
                      onChange={handleChange}
                    >
                      <option value="All Batches">
                        All Batches
                      </option>

                      <option value="Winter Internship B1">
                        Winter Internship B1
                      </option>

                      <option value="Winter Internship B2">
                        Winter Internship B2
                      </option>

                      <option value="Winter Internship B3">
                        Winter Internship B3
                      </option>
                    </select>
                  </div>
                </div>

                <div className="ap-field">
                  <label htmlFor="ap-description">
                    Project Description
                  </label>

                  <textarea
                    id="ap-description"
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    rows="4"
                    placeholder="Describe the project..."
                  />
                </div>

                <div className="ap-form-row">
                  <div className="ap-field">
                    <label htmlFor="ap-deadline">
                      Submission Deadline
                    </label>

                    <input
                      id="ap-deadline"
                      type="date"
                      name="deadline"
                      value={form.deadline}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="ap-field">
                    <label htmlFor="ap-status">
                      Project Status
                    </label>

                    <select
                      id="ap-status"
                      name="status"
                      value={form.status}
                      onChange={handleChange}
                    >
                      <option value="Draft">Draft</option>
                      <option value="Published">Published</option>
                    </select>
                  </div>
                </div>

                <div className="ap-field">
                  <label htmlFor="ap-requirement">
                    Project Requirements
                  </label>

                  <div className="ap-requirement-input">
                    <input
                      id="ap-requirement"
                      type="text"
                      value={requirementInput}
                      onChange={(event) =>
                        setRequirementInput(event.target.value)
                      }
                      placeholder="Add requirement"
                    />

                    <button
                      type="button"
                      onClick={addRequirement}
                    >
                      Add +
                    </button>
                  </div>

                  <div className="ap-requirement-list">
                    {form.requirements.map((requirement, index) => (
                      <div key={index}>
                        <span>{requirement}</span>

                        <button
                          type="button"
                          onClick={() => removeRequirement(index)}
                          aria-label={`Remove ${requirement}`}
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <button type="submit" className="ap-submit">
                  {editingId !== null
                    ? "Save Changes ↗"
                    : "Create Project ↗"}
                </button>
              </form>
            </div>
          </div>
        )}
      </section>
    </AdminLayout>
  );
}

export default AdminProjects;
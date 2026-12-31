import { useState } from "react";
import AdminLayout from "../layouts/AdminLayout";
import "./AdminResources.css";

const STORAGE_KEY = "readynest_admin_resources";

const initialResources = [
  {
    id: 1,
    title: "React Fundamentals",
    description: "Introduction to React components, props and state.",
    type: "Document",
    week: 1,
    batch: "All Batches",
    url: "https://react.dev/learn",
    status: "Published",
  },
  {
    id: 2,
    title: "Vite Documentation",
    description: "Learn how to develop and build applications using Vite.",
    type: "Document",
    week: 2,
    batch: "Winter Internship B1",
    url: "https://vite.dev/guide/",
    status: "Published",
  },
];

const emptyForm = {
  title: "",
  description: "",
  type: "Document",
  week: 1,
  batch: "All Batches",
  url: "",
  status: "Draft",
};

const resourceTypes = [
  "Video",
  "PDF",
  "Slides",
  "Document",
  "Code",
];

function AdminResources() {
  const [resources, setResources] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : initialResources;

      return Array.isArray(parsed) ? parsed : initialResources;
    } catch {
      return initialResources;
    }
  });

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [weekFilter, setWeekFilter] = useState("All");

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState("");

  const saveResources = (updated) => {
    setResources(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const openCreate = () => {
    setEditingId(null);
    setForm({ ...emptyForm });
    setMessage("");
    setShowModal(true);
  };

  const openEdit = (resource) => {
    setEditingId(resource.id);
    setForm({ ...resource });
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

  const handleSubmit = (event) => {
    event.preventDefault();

    const title = form.title.trim();
    const description = form.description.trim();
    const url = form.url.trim();

    if (!title || !url) {
      setMessage("Please complete all required fields.");
      return;
    }

    try {
      const parsed = new URL(url);

      if (!["http:", "https:"].includes(parsed.protocol)) {
        setMessage("Please enter a valid HTTP or HTTPS URL.");
        return;
      }
    } catch {
      setMessage("Please enter a valid resource URL.");
      return;
    }

    const resourceData = {
      ...form,
      title,
      description,
      url,
      week: Number(form.week),
    };

    const updated =
      editingId !== null
        ? resources.map((resource) =>
            resource.id === editingId
              ? { ...resourceData, id: editingId }
              : resource
          )
        : [
            ...resources,
            {
              ...resourceData,
              id: crypto.randomUUID(),
            },
          ];

    saveResources(updated);
    setShowModal(false);

    setMessage(
      editingId !== null
        ? "Resource updated locally."
        : "New resource created locally."
    );
  };

  const toggleStatus = (id) => {
    saveResources(
      resources.map((resource) =>
        resource.id === id
          ? {
              ...resource,
              status:
                resource.status === "Published"
                  ? "Draft"
                  : "Published",
            }
          : resource
      )
    );

    setMessage("Resource status updated locally.");
  };

  const deleteResource = (id) => {
    if (!window.confirm("Delete this resource?")) return;

    saveResources(
      resources.filter((resource) => resource.id !== id)
    );

    setMessage("Resource deleted locally.");
  };

  const filteredResources = resources.filter((resource) => {
    const query = search.toLowerCase().trim();

    const matchesSearch =
      resource.title.toLowerCase().includes(query) ||
      resource.description.toLowerCase().includes(query);

    const matchesType =
      typeFilter === "All" || resource.type === typeFilter;

    const matchesWeek =
      weekFilter === "All" ||
      Number(resource.week) === Number(weekFilter);

    return matchesSearch && matchesType && matchesWeek;
  });

  const publishedCount = resources.filter(
    (resource) => resource.status === "Published"
  ).length;

  return (
    <AdminLayout title="Learning Resources Management">
      <section className="ar-page">

        <div className="ar-intro">
          <div>
            <span className="ar-label">
              LEARNING MANAGEMENT
            </span>

            <h1>Learning Resources</h1>

            <p>
              Organize and publish learning materials
              for internship students.
            </p>
          </div>

          <button
            type="button"
            className="ar-primary"
            onClick={openCreate}
          >
            + Add Resource
          </button>
        </div>

        {message && (
          <div className="ar-message" role="status">
            {message}
          </div>
        )}

        <div className="ar-stats">
          {[
            { label: "Total Resources", value: resources.length },
            { label: "Published", value: publishedCount },
            {
              label: "Draft Resources",
              value: resources.length - publishedCount,
            },
            {
              label: "Resource Types",
              value: new Set(resources.map((r) => r.type)).size,
            },
          ].map((stat) => (
            <div className="ar-stat" key={stat.label}>
              <span>{stat.label}</span>
              <h2>{stat.value}</h2>
            </div>
          ))}
        </div>

        <div className="ar-toolbar">
          <input
            type="search"
            placeholder="Search resources..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="Search resources"
          />

          <select
            value={typeFilter}
            onChange={(event) => setTypeFilter(event.target.value)}
            aria-label="Filter by resource type"
          >
            <option value="All">All Types</option>

            {resourceTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>

          <select
            value={weekFilter}
            onChange={(event) => setWeekFilter(event.target.value)}
            aria-label="Filter by internship week"
          >
            <option value="All">All Weeks</option>

            {Array.from({ length: 8 }, (_, index) => (
              <option key={index + 1} value={index + 1}>
                Week {index + 1}
              </option>
            ))}
          </select>
        </div>

        <div className="ar-grid">
          {filteredResources.map((resource) => (
            <article className="ar-card" key={resource.id}>

              <div className="ar-card-top">
                <span>
                  WEEK {String(resource.week).padStart(2, "0")}
                </span>

                <span
                  className={`ar-status ${resource.status.toLowerCase()}`}
                >
                  {resource.status}
                </span>
              </div>

              <div className="ar-resource-icon">
                {resource.type === "Video"
                  ? "▶"
                  : resource.type === "Code"
                  ? "</>"
                  : resource.type === "Slides"
                  ? "▣"
                  : resource.type === "PDF"
                  ? "▤"
                  : "◇"}
              </div>

              <span className="ar-type">{resource.type}</span>

              <h2>{resource.title}</h2>
              <p className="ar-description">{resource.description}</p>

              <div className="ar-details">
                <div>
                  <span>Internship Batch</span>
                  <strong>{resource.batch}</strong>
                </div>

                <div>
                  <span>Resource Type</span>
                  <strong>{resource.type}</strong>
                </div>
              </div>

              <a
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="ar-open"
              >
                Open Resource ↗
              </a>

              <div className="ar-actions">
                <button
                  type="button"
                  onClick={() => openEdit(resource)}
                >
                  Edit
                </button>

                <button
                  type="button"
                  className="ar-secondary"
                  onClick={() => toggleStatus(resource.id)}
                >
                  {resource.status === "Published"
                    ? "Unpublish"
                    : "Publish"}
                </button>

                <button
                  type="button"
                  className="ar-delete"
                  onClick={() => deleteResource(resource.id)}
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>

        {filteredResources.length === 0 && (
          <div className="ar-empty">
            <h3>No resources found</h3>
            <p>Try another filter or add a new resource.</p>
          </div>
        )}

        {showModal && (
          <div className="ar-modal-overlay">
            <div
              className="ar-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="ar-modal-title"
            >
              <button
                type="button"
                className="ar-modal-close"
                onClick={() => setShowModal(false)}
                aria-label="Close resource form"
              >
                ×
              </button>

              <span className="ar-label">
                RESOURCE MANAGEMENT
              </span>

              <h2 id="ar-modal-title">
                {editingId !== null
                  ? "Edit Resource"
                  : "Add New Resource"}
              </h2>

              <form onSubmit={handleSubmit}>

                <div className="ar-field">
                  <label htmlFor="ar-title">Resource Title</label>

                  <input
                    id="ar-title"
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    required
                    placeholder="React Fundamentals"
                  />
                </div>

                <div className="ar-form-row">
                  <div className="ar-field">
                    <label htmlFor="ar-type">Resource Type</label>

                    <select
                      id="ar-type"
                      name="type"
                      value={form.type}
                      onChange={handleChange}
                    >
                      {resourceTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="ar-field">
                    <label htmlFor="ar-week">Internship Week</label>

                    <select
                      id="ar-week"
                      name="week"
                      value={form.week}
                      onChange={handleChange}
                    >
                      {Array.from({ length: 8 }, (_, index) => (
                        <option key={index + 1} value={index + 1}>
                          Week {index + 1}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="ar-field">
                  <label htmlFor="ar-batch">Internship Batch</label>

                  <select
                    id="ar-batch"
                    name="batch"
                    value={form.batch}
                    onChange={handleChange}
                  >
                    <option value="All Batches">All Batches</option>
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

                <div className="ar-field">
                  <label htmlFor="ar-description">Description</label>

                  <textarea
                    id="ar-description"
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    rows="4"
                    placeholder="Describe the learning resource..."
                  />
                </div>

                <div className="ar-field">
                  <label htmlFor="ar-url">Resource URL</label>

                  <input
                    id="ar-url"
                    type="url"
                    name="url"
                    value={form.url}
                    onChange={handleChange}
                    required
                    placeholder="https://example.com/resource"
                  />
                </div>

                <div className="ar-field">
                  <label htmlFor="ar-status">Status</label>

                  <select
                    id="ar-status"
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                  >
                    <option value="Draft">Draft</option>
                    <option value="Published">Published</option>
                  </select>
                </div>

                <button type="submit" className="ar-submit">
                  {editingId !== null
                    ? "Save Changes ↗"
                    : "Add Resource ↗"}
                </button>

              </form>
            </div>
          </div>
        )}
      </section>
    </AdminLayout>
  );
}

export default AdminResources;
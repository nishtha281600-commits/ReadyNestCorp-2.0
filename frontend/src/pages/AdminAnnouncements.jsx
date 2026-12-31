import { useState } from "react";
import AdminLayout from "../layouts/AdminLayout";
import "./AdminAnnouncements.css";

const STORAGE_KEY = "readynest_announcements";

const initialAnnouncements = [
  {
    id: 1,
    title: "Welcome to ReadyNestCorp",
    message:
      "Welcome to your internship journey! Check your weekly calendar and project requirements regularly.",
    batch: "All Batches",
    priority: "Important",
    status: "Published",
    createdAt: "2026-12-23",
  },
  {
    id: 2,
    title: "Week 2 Project Update",
    message:
      "The ReadyNestCorp Corporate App project is available. Review the requirements before submitting.",
    batch: "Winter Internship B1",
    priority: "Normal",
    status: "Published",
    createdAt: "2026-12-30",
  },
];

const emptyForm = {
  title: "",
  message: "",
  batch: "All Batches",
  priority: "Normal",
  status: "Draft",
};

function AdminAnnouncements() {
  const [announcements, setAnnouncements] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : initialAnnouncements;

      return Array.isArray(parsed) ? parsed : initialAnnouncements;
    } catch {
      return initialAnnouncements;
    }
  });

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [batchFilter, setBatchFilter] = useState("All");

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState("");

  const saveAnnouncements = (updated) => {
    setAnnouncements(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const openCreate = () => {
    setEditingId(null);
    setForm({ ...emptyForm });
    setMessage("");
    setShowModal(true);
  };

  const openEdit = (announcement) => {
    setEditingId(announcement.id);

    setForm({
      title: announcement.title,
      message: announcement.message,
      batch: announcement.batch,
      priority: announcement.priority,
      status: announcement.status,
    });

    setMessage("");
    setShowModal(true);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const title = form.title.trim();
    const announcementMessage = form.message.trim();

    if (!title || !announcementMessage) {
      setMessage("Please enter a title and message.");
      return;
    }

    const updated =
      editingId !== null
        ? announcements.map((item) =>
            item.id === editingId
              ? {
                  ...item,
                  ...form,
                  title,
                  message: announcementMessage,
                }
              : item
          )
        : [
            {
              ...form,
              id: crypto.randomUUID(),
              title,
              message: announcementMessage,
              createdAt: new Date().toISOString().slice(0, 10),
            },
            ...announcements,
          ];

    saveAnnouncements(updated);
    setShowModal(false);

    setMessage(
      editingId !== null
        ? "Announcement updated locally."
        : "Announcement created locally."
    );
  };

  const toggleStatus = (id) => {
    saveAnnouncements(
      announcements.map((item) =>
        item.id === id
          ? {
              ...item,
              status:
                item.status === "Published"
                  ? "Draft"
                  : "Published",
            }
          : item
      )
    );

    setMessage("Announcement status updated.");
  };

  const deleteAnnouncement = (id) => {
    if (!window.confirm("Delete this announcement?")) return;

    saveAnnouncements(
      announcements.filter((item) => item.id !== id)
    );

    setMessage("Announcement deleted locally.");
  };

  const filteredAnnouncements = announcements.filter((item) => {
    const query = search.toLowerCase().trim();

    const matchesSearch =
      item.title.toLowerCase().includes(query) ||
      item.message.toLowerCase().includes(query);

    const matchesStatus =
      statusFilter === "All" || item.status === statusFilter;

    const matchesBatch =
      batchFilter === "All" || item.batch === batchFilter;

    return matchesSearch && matchesStatus && matchesBatch;
  });

  const publishedCount = announcements.filter(
    (item) => item.status === "Published"
  ).length;

  const urgentCount = announcements.filter(
    (item) => item.priority === "Urgent"
  ).length;

  return (
    <AdminLayout title="Announcements Management">
      <section className="ann-page">
        <div className="ann-intro">
          <div>
            <span className="ann-label">STUDENT COMMUNICATION</span>
            <h1>Announcements</h1>
            <p>
              Create and manage important updates
              for internship students.
            </p>
          </div>

          <button
            type="button"
            className="ann-primary"
            onClick={openCreate}
          >
            + New Announcement
          </button>
        </div>

        {message && (
          <div className="ann-message" role="status">
            {message}
          </div>
        )}

        <div className="ann-stats">
          {[
            { label: "Total Announcements", value: announcements.length },
            { label: "Published", value: publishedCount },
            { label: "Drafts", value: announcements.length - publishedCount },
            { label: "Urgent", value: urgentCount },
          ].map((stat) => (
            <div className="ann-stat" key={stat.label}>
              <span>{stat.label}</span>
              <h2>{stat.value}</h2>
            </div>
          ))}
        </div>

        <div className="ann-toolbar">
          <input
            type="search"
            placeholder="Search announcements..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="Search announcements"
          />

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            aria-label="Filter by status"
          >
            <option value="All">All Status</option>
            <option value="Published">Published</option>
            <option value="Draft">Draft</option>
          </select>

          <select
            value={batchFilter}
            onChange={(event) => setBatchFilter(event.target.value)}
            aria-label="Filter by batch"
          >
            <option value="All">All Batches</option>
            <option value="Winter Internship B1">Winter Internship B1</option>
            <option value="Winter Internship B2">Winter Internship B2</option>
            <option value="Winter Internship B3">Winter Internship B3</option>
          </select>
        </div>

        <div className="ann-list">
          {filteredAnnouncements.map((item) => (
            <article className="ann-card" key={item.id}>
              <div className="ann-card-top">
                <div className="ann-badges">
                  <span
                    className={`ann-priority ${item.priority.toLowerCase()}`}
                  >
                    {item.priority}
                  </span>

                  <span
                    className={`ann-status ${item.status.toLowerCase()}`}
                  >
                    {item.status}
                  </span>
                </div>

                <span className="ann-date">{item.createdAt}</span>
              </div>

              <h2>{item.title}</h2>

              <p className="ann-description">{item.message}</p>

              <div className="ann-card-details">
                <span>Target Audience</span>
                <strong>{item.batch}</strong>
              </div>

              <div className="ann-actions">
                <button type="button" onClick={() => openEdit(item)}>
                  Edit ↗
                </button>

                <button
                  type="button"
                  className="ann-secondary"
                  onClick={() => toggleStatus(item.id)}
                >
                  {item.status === "Published" ? "Unpublish" : "Publish"}
                </button>

                <button
                  type="button"
                  className="ann-delete"
                  onClick={() => deleteAnnouncement(item.id)}
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>

        {filteredAnnouncements.length === 0 && (
          <div className="ann-empty">
            <h3>No announcements found</h3>
            <p>Try another filter or create an announcement.</p>
          </div>
        )}

        {showModal && (
          <div className="ann-modal-overlay">
            <div
              className="ann-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="ann-modal-title"
            >
              <button
                type="button"
                className="ann-modal-close"
                onClick={() => setShowModal(false)}
                aria-label="Close announcement form"
              >
                ×
              </button>

              <span className="ann-label">ANNOUNCEMENT EDITOR</span>

              <h2 id="ann-modal-title">
                {editingId !== null
                  ? "Edit Announcement"
                  : "Create Announcement"}
              </h2>

              <form onSubmit={handleSubmit}>
                <div className="ann-field">
                  <label htmlFor="ann-title">Announcement Title</label>
                  <input
                    id="ann-title"
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    placeholder="Important internship update"
                    maxLength={120}
                    required
                  />
                </div>

                <div className="ann-field">
                  <label htmlFor="ann-content">Message</label>
                  <textarea
                    id="ann-content"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows="6"
                    placeholder="Write your announcement..."
                    maxLength={2000}
                    required
                  />
                </div>

                <div className="ann-form-row">
                  <div className="ann-field">
                    <label htmlFor="ann-batch">Target Batch</label>
                    <select
                      id="ann-batch"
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

                  <div className="ann-field">
                    <label htmlFor="ann-priority">Priority</label>
                    <select
                      id="ann-priority"
                      name="priority"
                      value={form.priority}
                      onChange={handleChange}
                    >
                      <option value="Normal">Normal</option>
                      <option value="Important">Important</option>
                      <option value="Urgent">Urgent</option>
                    </select>
                  </div>
                </div>

                <div className="ann-field">
                  <label htmlFor="ann-status">Publication Status</label>
                  <select
                    id="ann-status"
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                  >
                    <option value="Draft">Draft</option>
                    <option value="Published">Published</option>
                  </select>
                </div>

                <button type="submit" className="ann-submit">
                  {editingId !== null
                    ? "Save Changes ↗"
                    : "Create Announcement ↗"}
                </button>
              </form>
            </div>
          </div>
        )}
      </section>
    </AdminLayout>
  );
}

export default AdminAnnouncements;
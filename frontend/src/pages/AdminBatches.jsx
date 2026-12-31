import { useState } from "react";
import AdminLayout from "../layouts/AdminLayout";
import "./AdminBatches.css";

const initialBatches = [
  {
    id: 1,
    name: "Winter Internship B1",
    domain: "Full Stack Development",
    mentor: "Saurabh Upadhyay",
    startDate: "2026-12-23",
    endDate: "2027-02-23",
    students: ["Nishtha Sharma", "Student A"],
    status: "Active",
  },
  {
    id: 2,
    name: "Winter Internship B2",
    domain: "Frontend Development",
    mentor: "Saurabh Upadhyay",
    startDate: "2026-12-23",
    endDate: "2027-02-23",
    students: ["Student B", "Student C"],
    status: "Active",
  },
  {
    id: 3,
    name: "Winter Internship B3",
    domain: "UI/UX Design",
    mentor: "Saurabh Upadhyay",
    startDate: "2026-12-23",
    endDate: "2027-02-23",
    students: ["Student D"],
    status: "Active",
  },
];

const availableStudents = [
  "Nishtha Sharma",
  "Student A",
  "Student B",
  "Student C",
  "Student D",
];

const emptyForm = {
  name: "",
  domain: "",
  mentor: "",
  startDate: "",
  endDate: "",
  students: [],
  status: "Active",
};

function AdminBatches() {
  const [batches, setBatches] = useState(() => {
    try {
      const saved = localStorage.getItem("readynest_admin_batches");
      return saved ? JSON.parse(saved) : initialBatches;
    } catch {
      return initialBatches;
    }
  });

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState("");

  const saveBatches = (updated) => {
    setBatches(updated);
    localStorage.setItem(
      "readynest_admin_batches",
      JSON.stringify(updated)
    );
  };

  const openCreate = () => {
    setEditingId(null);
    setForm({ ...emptyForm, students: [] });
    setShowModal(true);
  };

  const openEdit = (batch) => {
    setEditingId(batch.id);
    setForm({ ...batch, students: [...batch.students] });
    setShowModal(true);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const toggleStudent = (student) => {
    setForm((previous) => ({
      ...previous,
      students: previous.students.includes(student)
        ? previous.students.filter((name) => name !== student)
        : [...previous.students, student],
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (form.endDate < form.startDate) {
      setMessage("End date cannot be before start date.");
      return;
    }

    const updated = editingId
      ? batches.map((batch) =>
          batch.id === editingId ? { ...form, id: editingId } : batch
        )
      : [...batches, { ...form, id: Date.now() }];

    saveBatches(updated);
    setShowModal(false);
    setMessage(
      editingId
        ? "Batch updated locally."
        : "New batch created locally."
    );
  };

  const changeStatus = (id) => {
    saveBatches(
      batches.map((batch) =>
        batch.id === id
          ? {
              ...batch,
              status: batch.status === "Active"
                ? "Completed"
                : "Active",
            }
          : batch
      )
    );
  };

  const filteredBatches = batches.filter((batch) => {
    const query = search.toLowerCase().trim();

    const matchesSearch =
      batch.name.toLowerCase().includes(query) ||
      batch.domain.toLowerCase().includes(query) ||
      batch.mentor.toLowerCase().includes(query);

    const matchesStatus =
      filter === "All" || batch.status === filter;

    return matchesSearch && matchesStatus;
  });

  const activeCount = batches.filter(
    (batch) => batch.status === "Active"
  ).length;

  const totalEnrollments = batches.reduce(
    (sum, batch) => sum + batch.students.length,
    0
  );

  return (
    <AdminLayout title="Internship Batches">
      <section className="batches-page">

        <div className="batches-intro">
          <div>
            <span className="batches-label">
              INTERNSHIP MANAGEMENT
            </span>

            <h1>Internship Batches</h1>

            <p>
              Create and manage internship batches,
              mentors, students and schedules.
            </p>
          </div>

          <button
            type="button"
            className="batches-create"
            onClick={openCreate}
          >
            + Create Batch
          </button>
        </div>

        {message && (
          <div className="batches-message" role="status">
            {message}
          </div>
        )}

        <div className="batches-stats">
          <div className="batch-stat">
            <span>Total Batches</span>
            <h2>{batches.length}</h2>
          </div>

          <div className="batch-stat">
            <span>Active Batches</span>
            <h2>{activeCount}</h2>
          </div>

          <div className="batch-stat">
            <span>Completed Batches</span>
            <h2>{batches.length - activeCount}</h2>
          </div>

          <div className="batch-stat">
            <span>Total Enrollments</span>
            <h2>{totalEnrollments}</h2>
          </div>
        </div>

        <div className="batches-toolbar">
          <input
            type="search"
            placeholder="Search batches, domains or mentors..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="Search batches"
          />

          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            aria-label="Filter batches"
          >
            <option value="All">All Batches</option>
            <option value="Active">Active</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <div className="batches-grid">
          {filteredBatches.map((batch) => (
            <article className="batch-card" key={batch.id}>
              <div className="batch-card-top">
                <span>INTERNSHIP BATCH</span>

                <span
                  className={`batch-status ${batch.status.toLowerCase()}`}
                >
                  {batch.status}
                </span>
              </div>

              <h2>{batch.name}</h2>
              <p className="batch-domain">{batch.domain}</p>

              <div className="batch-details">
                <div>
                  <span>Assigned Mentor</span>
                  <strong>{batch.mentor}</strong>
                </div>

                <div>
                  <span>Start Date</span>
                  <strong>{batch.startDate}</strong>
                </div>

                <div>
                  <span>End Date</span>
                  <strong>{batch.endDate}</strong>
                </div>

                <div>
                  <span>Students</span>
                  <strong>{batch.students.length}</strong>
                </div>
              </div>

              <div className="batch-students">
                <h3>Enrolled Students</h3>

                {batch.students.length ? (
                  <div className="batch-student-tags">
                    {batch.students.map((student) => (
                      <span key={student}>{student}</span>
                    ))}
                  </div>
                ) : (
                  <p>No students assigned yet.</p>
                )}
              </div>

              <div className="batch-actions">
                <button
                  type="button"
                  onClick={() => openEdit(batch)}
                >
                  Edit Batch ↗
                </button>

                <button
                  type="button"
                  className="batch-status-button"
                  onClick={() => changeStatus(batch.id)}
                >
                  {batch.status === "Active"
                    ? "Mark Completed"
                    : "Reactivate"}
                </button>
              </div>
            </article>
          ))}
        </div>

        {filteredBatches.length === 0 && (
          <div className="batches-empty">
            No batches match your search.
          </div>
        )}

        {showModal && (
          <div className="batch-modal-overlay">
            <div
              className="batch-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="batch-modal-title"
            >
              <button
                type="button"
                className="batch-modal-close"
                onClick={() => setShowModal(false)}
                aria-label="Close form"
              >
                ×
              </button>

              <span className="batches-label">
                BATCH MANAGEMENT
              </span>

              <h2 id="batch-modal-title">
                {editingId ? "Edit Batch" : "Create New Batch"}
              </h2>

              <form onSubmit={handleSubmit}>
                <div className="batch-field">
                  <label htmlFor="batch-name">Batch Name</label>
                  <input
                    id="batch-name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Winter Internship B4"
                  />
                </div>

                <div className="batch-field">
                  <label htmlFor="batch-domain">Internship Domain</label>
                  <input
                    id="batch-domain"
                    name="domain"
                    value={form.domain}
                    onChange={handleChange}
                    required
                    placeholder="Full Stack Development"
                  />
                </div>

                <div className="batch-field">
                  <label htmlFor="batch-mentor">Assigned Mentor</label>
                  <input
                    id="batch-mentor"
                    name="mentor"
                    value={form.mentor}
                    onChange={handleChange}
                    required
                    placeholder="Mentor name"
                  />
                </div>

                <div className="batch-form-row">
                  <div className="batch-field">
                    <label htmlFor="batch-start">Start Date</label>
                    <input
                      id="batch-start"
                      type="date"
                      name="startDate"
                      value={form.startDate}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="batch-field">
                    <label htmlFor="batch-end">End Date</label>
                    <input
                      id="batch-end"
                      type="date"
                      name="endDate"
                      value={form.endDate}
                      onChange={handleChange}
                      min={form.startDate || undefined}
                      required
                    />
                  </div>
                </div>

                <div className="batch-field">
                  <label htmlFor="batch-status">Status</label>
                  <select
                    id="batch-status"
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                  >
                    <option value="Active">Active</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>

                <fieldset className="batch-student-selection">
                  <legend>Assign Students</legend>

                  {availableStudents.map((student) => (
                    <label key={student}>
                      <input
                        type="checkbox"
                        checked={form.students.includes(student)}
                        onChange={() => toggleStudent(student)}
                      />
                      {student}
                    </label>
                  ))}
                </fieldset>

                <button type="submit" className="batch-submit">
                  {editingId ? "Save Changes ↗" : "Create Batch ↗"}
                </button>
              </form>
            </div>
          </div>
        )}
      </section>
    </AdminLayout>
  );
}

export default AdminBatches;
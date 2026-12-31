import { useState } from "react";
import AdminLayout from "../layouts/AdminLayout";
import "./AdminCalendar.css";

const initialEvents = [
  {
    id: 1,
    title: "Internship Orientation",
    type: "Live Class",
    week: 1,
    batch: "All Batches",
    date: "2026-12-23",
    time: "18:00",
    description: "Introduction to the internship program.",
    status: "Completed",
  },
  {
    id: 2,
    title: "Week 1 Project Discussion",
    type: "Live Class",
    week: 1,
    batch: "All Batches",
    date: "2026-12-30",
    time: "18:00",
    description: "Discussion of Week 1 project requirements.",
    status: "Completed",
  },
  {
    id: 3,
    title: "ReadyNestCorp App Development",
    type: "Learning Activity",
    week: 2,
    batch: "Winter Internship B1",
    date: "2027-01-02",
    time: "14:00",
    description: "Frontend development and dashboard implementation.",
    status: "Scheduled",
  },
  {
    id: 4,
    title: "Week 2 Project Submission",
    type: "Project Deadline",
    week: 2,
    batch: "All Batches",
    date: "2027-01-05",
    time: "23:59",
    description: "Submit GitHub repository and live project URL.",
    status: "Scheduled",
  },
];

const emptyForm = {
  title: "",
  type: "Live Class",
  week: 2,
  batch: "All Batches",
  date: "",
  time: "",
  description: "",
  status: "Scheduled",
};

const eventTypes = [
  "Live Class",
  "Learning Activity",
  "Project Deadline",
  "Announcement",
];

function AdminCalendar() {
  const [events, setEvents] = useState(() => {
    try {
      const saved = localStorage.getItem("readynest_admin_calendar");

      return saved ? JSON.parse(saved) : initialEvents;
    } catch {
      return initialEvents;
    }
  });

  const [selectedWeek, setSelectedWeek] = useState(2);
  const [typeFilter, setTypeFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState("");

  const saveEvents = (updated) => {
    setEvents(updated);

    localStorage.setItem(
      "readynest_admin_calendar",
      JSON.stringify(updated)
    );
  };

  const openCreate = () => {
    setEditingId(null);
    setForm({
      ...emptyForm,
      week: selectedWeek,
    });
    setMessage("");
    setShowModal(true);
  };

  const openEdit = (event) => {
    setEditingId(event.id);
    setForm({ ...event });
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

    if (!form.title.trim() || !form.date || !form.time) {
      setMessage("Please complete all required fields.");
      return;
    }

    const updated = editingId !== null
      ? events.map((item) =>
          item.id === editingId
            ? { ...form, id: editingId }
            : item
        )
      : [
          ...events,
          {
            ...form,
            id: Date.now(),
          },
        ];

    saveEvents(updated);
    setSelectedWeek(Number(form.week));
    setShowModal(false);

    setMessage(
      editingId !== null
        ? "Activity updated locally."
        : "New activity scheduled locally."
    );
  };

  const deleteEvent = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this activity?"
    );

    if (!confirmed) return;

    saveEvents(events.filter((event) => event.id !== id));

    setMessage("Activity deleted locally.");
  };

  const filteredEvents = events
    .filter(
      (event) =>
        Number(event.week) === selectedWeek &&
        (typeFilter === "All" || event.type === typeFilter)
    )
    .sort((a, b) =>
      `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`)
    );

  const totalClasses = events.filter(
    (event) => event.type === "Live Class"
  ).length;

  const totalDeadlines = events.filter(
    (event) => event.type === "Project Deadline"
  ).length;

  const scheduledEvents = events.filter(
    (event) => event.status === "Scheduled"
  ).length;

  return (
    <AdminLayout title="Weekly Calendar Management">
      <section className="admin-calendar-page">

        <div className="ac-intro">
          <div>
            <span className="ac-label">
              INTERNSHIP SCHEDULING
            </span>

            <h1>Weekly Calendar</h1>

            <p>
              Schedule classes, learning activities,
              project deadlines and announcements.
            </p>
          </div>

          <button
            type="button"
            className="ac-create"
            onClick={openCreate}
          >
            + Schedule Activity
          </button>
        </div>

        {message && (
          <div className="ac-message" role="status">
            {message}
          </div>
        )}

        <div className="ac-stats">
          {[
            { label: "Total Activities", value: events.length },
            { label: "Live Classes", value: totalClasses },
            { label: "Project Deadlines", value: totalDeadlines },
            { label: "Scheduled", value: scheduledEvents },
          ].map((stat) => (
            <div className="ac-stat" key={stat.label}>
              <span>{stat.label}</span>
              <h2>{stat.value}</h2>
            </div>
          ))}
        </div>

        <div className="ac-week-section">
          <div className="ac-section-heading">
            <div>
              <span>INTERNSHIP TIMELINE</span>
              <h2>Select Internship Week</h2>
            </div>

            <span>WEEK {String(selectedWeek).padStart(2, "0")}</span>
          </div>

          <div className="ac-weeks">
            {Array.from({ length: 8 }, (_, index) => (
              <button
                type="button"
                key={index + 1}
                className={
                  selectedWeek === index + 1 ? "selected" : ""
                }
                onClick={() => setSelectedWeek(index + 1)}
              >
                W{index + 1}
              </button>
            ))}
          </div>
        </div>

        <div className="ac-activities">
          <div className="ac-section-heading">
            <div>
              <span>WEEK {selectedWeek} SCHEDULE</span>
              <h2>Scheduled Activities</h2>
            </div>

            <select
              value={typeFilter}
              onChange={(event) =>
                setTypeFilter(event.target.value)
              }
              aria-label="Filter activities"
            >
              <option value="All">All Activities</option>

              {eventTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          {filteredEvents.length ? (
            <div className="ac-event-list">
              {filteredEvents.map((event) => (
                <article className="ac-event" key={event.id}>
                  <div className="ac-event-date">
                    <strong>
                      {new Date(
                        `${event.date}T12:00:00`
                      ).getDate()}
                    </strong>

                    <span>
                      {new Date(
                        `${event.date}T12:00:00`
                      ).toLocaleDateString("en-US", {
                        month: "short",
                      })}
                    </span>
                  </div>

                  <div className="ac-event-info">
                    <div className="ac-event-meta">
                      <span>{event.type}</span>
                      <span>{event.batch}</span>
                    </div>

                    <h3>{event.title}</h3>

                    <p>{event.description}</p>

                    <small>
                      {event.date} • {event.time}
                    </small>
                  </div>

                  <div className="ac-event-actions">
                    <span
                      className={`ac-status ${event.status.toLowerCase()}`}
                    >
                      {event.status}
                    </span>

                    <button
                      type="button"
                      onClick={() => openEdit(event)}
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      className="ac-delete"
                      onClick={() => deleteEvent(event.id)}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="ac-empty">
              <h3>No activities scheduled</h3>
              <p>
                Create an activity for this week
                or change your filter.
              </p>
            </div>
          )}
        </div>

        {showModal && (
          <div className="ac-modal-overlay">
            <div
              className="ac-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="ac-modal-title"
            >
              <button
                type="button"
                className="ac-modal-close"
                onClick={() => setShowModal(false)}
                aria-label="Close form"
              >
                ×
              </button>

              <span className="ac-label">
                CALENDAR MANAGEMENT
              </span>

              <h2 id="ac-modal-title">
                {editingId !== null
                  ? "Edit Activity"
                  : "Schedule New Activity"}
              </h2>

              <form onSubmit={handleSubmit}>
                <div className="ac-field">
                  <label htmlFor="ac-title">
                    Activity Title
                  </label>

                  <input
                    id="ac-title"
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    required
                    placeholder="Training Lecture 5"
                  />
                </div>

                <div className="ac-form-row">
                  <div className="ac-field">
                    <label htmlFor="ac-type">
                      Activity Type
                    </label>

                    <select
                      id="ac-type"
                      name="type"
                      value={form.type}
                      onChange={handleChange}
                    >
                      {eventTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="ac-field">
                    <label htmlFor="ac-week">
                      Internship Week
                    </label>

                    <select
                      id="ac-week"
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
                </div>

                <div className="ac-field">
                  <label htmlFor="ac-batch">
                    Internship Batch
                  </label>

                  <select
                    id="ac-batch"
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

                <div className="ac-form-row">
                  <div className="ac-field">
                    <label htmlFor="ac-date">Date</label>

                    <input
                      id="ac-date"
                      type="date"
                      name="date"
                      value={form.date}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="ac-field">
                    <label htmlFor="ac-time">Time</label>

                    <input
                      id="ac-time"
                      type="time"
                      name="time"
                      value={form.time}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="ac-field">
                  <label htmlFor="ac-description">
                    Description
                  </label>

                  <textarea
                    id="ac-description"
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    rows="4"
                    placeholder="Describe the activity..."
                  />
                </div>

                <div className="ac-field">
                  <label htmlFor="ac-status">
                    Status
                  </label>

                  <select
                    id="ac-status"
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                  >
                    <option value="Scheduled">Scheduled</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>

                <button type="submit" className="ac-submit">
                  {editingId !== null
                    ? "Save Changes ↗"
                    : "Schedule Activity ↗"}
                </button>
              </form>
            </div>
          </div>
        )}
      </section>
    </AdminLayout>
  );
}

export default AdminCalendar;
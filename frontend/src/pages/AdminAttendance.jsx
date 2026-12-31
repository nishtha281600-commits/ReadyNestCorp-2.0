import { useState } from "react";
import AdminLayout from "../layouts/AdminLayout";
import "./AdminAttendance.css";

const students = [
  { id: 1, name: "Nishtha Sharma", batch: "Winter Internship B1" },
  { id: 2, name: "Student A", batch: "Winter Internship B1" },
  { id: 3, name: "Student B", batch: "Winter Internship B2" },
  { id: 4, name: "Student C", batch: "Winter Internship B2" },
  { id: 5, name: "Student D", batch: "Winter Internship B3" },
];

const sessions = [
  {
    id: 1,
    title: "Winter Internship Orientation",
    date: "2026-12-23",
  },
  {
    id: 2,
    title: "Training Lecture 2",
    date: "2026-12-25",
  },
  {
    id: 3,
    title: "Training Lecture 3",
    date: "2026-12-28",
  },
  {
    id: 4,
    title: "Training Lecture 4",
    date: "2026-12-30",
  },
];

const initialAttendance = {
  1: { 1: "Present", 2: "Present", 3: "Present", 4: "Present" },
  2: { 1: "Present", 2: "Present", 3: "Late", 4: "Present" },
  3: { 1: "Present", 2: "Absent", 3: "Present", 4: "Present" },
  4: { 1: "Present", 2: "Absent", 3: "Late", 4: "Present" },
  5: { 1: "Present", 2: "Present", 3: "Present", 4: "Absent" },
};

function AdminAttendance() {
  const [attendance, setAttendance] = useState(() => {
    try {
      const saved = localStorage.getItem("readynest_admin_attendance");

      return saved ? JSON.parse(saved) : initialAttendance;
    } catch {
      return initialAttendance;
    }
  });

  const [selectedSession, setSelectedSession] = useState(4);
  const [search, setSearch] = useState("");
  const [batchFilter, setBatchFilter] = useState("All");
  const [message, setMessage] = useState("");

  const saveAttendance = (updated) => {
    setAttendance(updated);

    localStorage.setItem(
      "readynest_admin_attendance",
      JSON.stringify(updated)
    );
  };

  const markAttendance = (studentId, status) => {
    const updated = {
      ...attendance,
      [studentId]: {
        ...attendance[studentId],
        [selectedSession]: status,
      },
    };

    saveAttendance(updated);
    setMessage("Attendance updated locally.");
  };

  const getStatus = (studentId, sessionId) =>
    attendance[studentId]?.[sessionId] || "Not Marked";

  const getAttendanceRate = (studentId) => {
    const records = Object.values(attendance[studentId] || {});

    if (!records.length) return 0;

    const present = records.filter(
      (status) => status === "Present"
    ).length;

    return Math.round((present / records.length) * 100);
  };

  const filteredStudents = students.filter((student) => {
    const matchesSearch = student.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesBatch =
      batchFilter === "All" || student.batch === batchFilter;

    return matchesSearch && matchesBatch;
  });

  const sessionRecords = students.map((student) =>
    getStatus(student.id, selectedSession)
  );

  const presentCount = sessionRecords.filter(
    (status) => status === "Present"
  ).length;

  const absentCount = sessionRecords.filter(
    (status) => status === "Absent"
  ).length;

  const lateCount = sessionRecords.filter(
    (status) => status === "Late"
  ).length;

  const selectedSessionData = sessions.find(
    (session) => session.id === Number(selectedSession)
  );

  return (
    <AdminLayout title="Attendance Management">
      <section className="admin-attendance-page">

        <div className="aa-intro">
          <div>
            <span className="aa-label">
              STUDENT PARTICIPATION
            </span>

            <h1>Attendance Management</h1>

            <p>
              Monitor student participation and manage
              attendance records for internship sessions.
            </p>
          </div>

          <div className="aa-summary">
            <span>TOTAL STUDENTS</span>
            <strong>{students.length}</strong>
          </div>
        </div>

        {message && (
          <div className="aa-message" role="status">
            {message}
          </div>
        )}

        <div className="aa-stats">
          {[
            { label: "Present", value: presentCount },
            { label: "Absent", value: absentCount },
            { label: "Late", value: lateCount },
            {
              label: "Not Marked",
              value:
                students.length -
                presentCount -
                absentCount -
                lateCount,
            },
          ].map((stat) => (
            <div className="aa-stat" key={stat.label}>
              <span>{stat.label}</span>
              <h2>{stat.value}</h2>
            </div>
          ))}
        </div>

        {/* Session Selection */}

        <div className="aa-session-card">
          <div>
            <span>SELECT CLASS SESSION</span>
            <h2>Attendance Session</h2>
          </div>

          <select
            value={selectedSession}
            onChange={(event) => {
              setSelectedSession(Number(event.target.value));
              setMessage("");
            }}
            aria-label="Select attendance session"
          >
            {sessions.map((session) => (
              <option key={session.id} value={session.id}>
                {session.title} - {session.date}
              </option>
            ))}
          </select>
        </div>

        {/* Student Attendance */}

        <div className="aa-directory">
          <div className="aa-directory-header">
            <div>
              <span>SESSION ATTENDANCE</span>
              <h2>{selectedSessionData?.title}</h2>
              <p>{selectedSessionData?.date}</p>
            </div>
          </div>

          <div className="aa-toolbar">
            <input
              type="search"
              placeholder="Search students..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search students"
            />

            <select
              value={batchFilter}
              onChange={(event) =>
                setBatchFilter(event.target.value)
              }
              aria-label="Filter by batch"
            >
              <option value="All">All Batches</option>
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

          <div className="aa-table-wrapper">
            <table className="aa-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Batch</th>
                  <th>Attendance Rate</th>
                  <th>Status</th>
                  <th>Mark Attendance</th>
                </tr>
              </thead>

              <tbody>
                {filteredStudents.map((student) => {
                  const status = getStatus(
                    student.id,
                    selectedSession
                  );

                  return (
                    <tr key={student.id}>
                      <td>
                        <div className="aa-student">
                          <div className="aa-avatar">
                            {student.name
                              .split(" ")
                              .map((word) => word[0])
                              .slice(0, 2)
                              .join("")}
                          </div>

                          <strong>{student.name}</strong>
                        </div>
                      </td>

                      <td>{student.batch}</td>

                      <td>
                        {getAttendanceRate(student.id)}%
                      </td>

                      <td>
                        <span
                          className={`aa-status ${status
                            .toLowerCase()
                            .replace(" ", "-")}`}
                        >
                          {status}
                        </span>
                      </td>

                      <td>
                        <div className="aa-actions">
                          {["Present", "Absent", "Late"].map(
                            (option) => (
                              <button
                                key={option}
                                type="button"
                                className={
                                  status === option
                                    ? `selected ${option.toLowerCase()}`
                                    : ""
                                }
                                onClick={() =>
                                  markAttendance(student.id, option)
                                }
                              >
                                {option}
                              </button>
                            )
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}

                {filteredStudents.length === 0 && (
                  <tr>
                    <td colSpan="5" className="aa-empty">
                      No students found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Attendance History */}

        <div className="aa-history">
          <div className="aa-history-header">
            <span>ATTENDANCE OVERVIEW</span>
            <h2>Session History</h2>
          </div>

          <div className="aa-history-grid">
            {sessions.map((session) => (
              <div className="aa-history-card" key={session.id}>
                <span>{session.date}</span>
                <h3>{session.title}</h3>

                <p>
                  {
                    students.filter(
                      (student) =>
                        getStatus(student.id, session.id) === "Present"
                    ).length
                  }{" "}
                  / {students.length} Present
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </AdminLayout>
  );
}

export default AdminAttendance;
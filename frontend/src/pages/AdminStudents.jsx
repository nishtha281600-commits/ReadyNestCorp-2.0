import { useState } from "react";
import AdminLayout from "../layouts/AdminLayout";
import "./AdminStudents.css";

const initialStudents = [
  {
    id: 1,
    name: "Nishtha Sharma",
    email: "nishtha@example.com",
    batch: "Winter Internship B1",
    domain: "Full Stack Development",
    xp: 7,
    attendance: 100,
    projects: 1,
    reviews: 1,
    status: "Active",
  },
  {
    id: 2,
    name: "Student A",
    email: "student.a@example.com",
    batch: "Winter Internship B1",
    domain: "Frontend Development",
    xp: 9,
    attendance: 95,
    projects: 2,
    reviews: 1,
    status: "Active",
  },
  {
    id: 3,
    name: "Student B",
    email: "student.b@example.com",
    batch: "Winter Internship B2",
    domain: "Full Stack Development",
    xp: 8,
    attendance: 85,
    projects: 2,
    reviews: 1,
    status: "Active",
  },
  {
    id: 4,
    name: "Student C",
    email: "student.c@example.com",
    batch: "Winter Internship B2",
    domain: "UI/UX Design",
    xp: 6,
    attendance: 75,
    projects: 1,
    reviews: 1,
    status: "Inactive",
  },
  {
    id: 5,
    name: "Student D",
    email: "student.d@example.com",
    batch: "Winter Internship B3",
    domain: "Frontend Development",
    xp: 7,
    attendance: 90,
    projects: 1,
    reviews: 1,
    status: "Active",
  },
];

function AdminStudents() {
  const [students, setStudents] = useState(() => {
    try {
      const saved = localStorage.getItem("readynest_admin_students");

      return saved ? JSON.parse(saved) : initialStudents;
    } catch {
      return initialStudents;
    }
  });

  const [search, setSearch] = useState("");
  const [batchFilter, setBatchFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedStudent, setSelectedStudent] = useState(null);

  const saveStudents = (updated) => {
    setStudents(updated);

    localStorage.setItem(
      "readynest_admin_students",
      JSON.stringify(updated)
    );
  };

  const toggleStatus = (id) => {
    const updated = students.map((student) =>
      student.id === id
        ? {
            ...student,
            status:
              student.status === "Active"
                ? "Inactive"
                : "Active",
          }
        : student
    );

    saveStudents(updated);

    if (selectedStudent?.id === id) {
      setSelectedStudent(
        updated.find((student) => student.id === id)
      );
    }
  };

  const filteredStudents = students.filter((student) => {
    const query = search.toLowerCase().trim();

    const matchesSearch =
      student.name.toLowerCase().includes(query) ||
      student.email.toLowerCase().includes(query);

    const matchesBatch =
      batchFilter === "All" || student.batch === batchFilter;

    const matchesStatus =
      statusFilter === "All" ||
      student.status === statusFilter;

    return matchesSearch && matchesBatch && matchesStatus;
  });

  const activeStudents = students.filter(
    (student) => student.status === "Active"
  ).length;

  const averageAttendance = students.length
    ? Math.round(
        students.reduce(
          (sum, student) => sum + student.attendance,
          0
        ) / students.length
      )
    : 0;

  const batches = [
    ...new Set(students.map((student) => student.batch)),
  ];

  return (
    <AdminLayout title="Student Management">
      <section className="admin-students-page">

        <div className="students-intro">
          <div>
            <span className="students-label">
              INTERNSHIP MANAGEMENT
            </span>

            <h1>Student Management</h1>

            <p>
              Monitor student progress, attendance,
              projects and internship participation.
            </p>
          </div>

          <div className="students-summary">
            <span>TOTAL STUDENTS</span>
            <strong>{students.length}</strong>
          </div>
        </div>

        {/* Statistics */}

        <div className="students-stats">
          <div className="students-stat-card">
            <span>Active Students</span>
            <h2>{activeStudents}</h2>
            <p>Currently participating</p>
          </div>

          <div className="students-stat-card">
            <span>Inactive Students</span>
            <h2>{students.length - activeStudents}</h2>
            <p>Inactive accounts</p>
          </div>

          <div className="students-stat-card">
            <span>Internship Batches</span>
            <h2>{batches.length}</h2>
            <p>Registered batches</p>
          </div>

          <div className="students-stat-card">
            <span>Average Attendance</span>
            <h2>{averageAttendance}%</h2>
            <p>Across all students</p>
          </div>
        </div>

        {/* Student Directory */}

        <div className="students-directory">
          <div className="students-directory-header">
            <div>
              <span>STUDENT DIRECTORY</span>
              <h2>All Students</h2>
            </div>

            <span className="students-count">
              {filteredStudents.length} Results
            </span>
          </div>

          <div className="students-toolbar">
            <input
              type="search"
              placeholder="Search by name or email..."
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

              {batches.map((batch) => (
                <option key={batch} value={batch}>
                  {batch}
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
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

          <div className="students-table-wrapper">
            <table className="students-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Batch</th>
                  <th>XP</th>
                  <th>Attendance</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredStudents.map((student) => (
                  <tr key={student.id}>
                    <td>
                      <div className="student-identity">
                        <div className="student-list-avatar">
                          {student.name
                            .split(" ")
                            .map((word) => word[0])
                            .slice(0, 2)
                            .join("")}
                        </div>

                        <div>
                          <strong>{student.name}</strong>
                          <span>{student.email}</span>
                        </div>
                      </div>
                    </td>

                    <td>{student.batch}</td>

                    <td>
                      <strong>{student.xp} XP</strong>
                    </td>

                    <td>{student.attendance}%</td>

                    <td>
                      <span
                        className={`student-status ${student.status.toLowerCase()}`}
                      >
                        {student.status}
                      </span>
                    </td>

                    <td>
                      <button
                        type="button"
                        className="student-view-button"
                        onClick={() => setSelectedStudent(student)}
                      >
                        View Details ↗
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredStudents.length === 0 && (
                  <tr>
                    <td colSpan="6" className="students-empty">
                      No students match your filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Student Details Modal */}

        {selectedStudent && (
          <div
            className="student-modal-overlay"
            onClick={() => setSelectedStudent(null)}
          >
            <div
              className="student-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="student-detail-title"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                className="student-modal-close"
                onClick={() => setSelectedStudent(null)}
                aria-label="Close student details"
              >
                ×
              </button>

              <span className="students-label">
                STUDENT PROFILE
              </span>

              <div className="student-modal-profile">
                <div className="student-modal-avatar">
                  {selectedStudent.name
                    .split(" ")
                    .map((word) => word[0])
                    .slice(0, 2)
                    .join("")}
                </div>

                <div>
                  <h2 id="student-detail-title">
                    {selectedStudent.name}
                  </h2>

                  <p>{selectedStudent.email}</p>

                  <span
                    className={`student-status ${selectedStudent.status.toLowerCase()}`}
                  >
                    {selectedStudent.status}
                  </span>
                </div>
              </div>

              <div className="student-detail-list">
                <div>
                  <span>Internship Batch</span>
                  <strong>{selectedStudent.batch}</strong>
                </div>

                <div>
                  <span>Internship Domain</span>
                  <strong>{selectedStudent.domain}</strong>
                </div>

                <div>
                  <span>Total XP</span>
                  <strong>{selectedStudent.xp} XP</strong>
                </div>

                <div>
                  <span>Attendance</span>
                  <strong>{selectedStudent.attendance}%</strong>
                </div>

                <div>
                  <span>Submitted Projects</span>
                  <strong>{selectedStudent.projects}</strong>
                </div>

                <div>
                  <span>Completed Reviews</span>
                  <strong>{selectedStudent.reviews}</strong>
                </div>
              </div>

              <button
                type="button"
                className={`student-toggle-button ${
                  selectedStudent.status === "Active"
                    ? "deactivate"
                    : ""
                }`}
                onClick={() => toggleStatus(selectedStudent.id)}
              >
                {selectedStudent.status === "Active"
                  ? "Deactivate Student"
                  : "Activate Student"}
              </button>

              <p className="student-demo-note">
                Demo only: account status changes are saved
                locally and do not affect real user access.
              </p>
            </div>
          </div>
        )}
      </section>
    </AdminLayout>
  );
}

export default AdminStudents;
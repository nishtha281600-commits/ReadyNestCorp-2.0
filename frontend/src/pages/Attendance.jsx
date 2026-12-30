import { useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import "./Attendance.css";

// Demo attendance data, not connected to backend
const sessions = [
  {
    id: 1,
    date: "2026-12-23",
    title: "Winter Internship Orientation",
    time: "6:00 PM",
    duration: "1h 7m",
    status: "Present",
  },
  {
    id: 2,
    date: "2026-12-25",
    title: "Training Lecture 2",
    time: "6:00 PM",
    duration: "44m 12s",
    status: "Present",
  },
  {
    id: 3,
    date: "2026-12-28",
    title: "Training Lecture 3",
    time: "6:00 PM",
    duration: "51m 41s",
    status: "Present",
  },
  {
    id: 4,
    date: "2026-12-30",
    title: "Training Lecture 4",
    time: "6:00 PM",
    duration: "1h 3m",
    status: "Present",
  },
];

const months = [
  "January", "February", "March", "April",
  "May", "June", "July", "August",
  "September", "October", "November", "December",
];

function Attendance() {
  const [currentDate, setCurrentDate] = useState(
    new Date(2026, 11, 1)
  );

  const [selectedDate, setSelectedDate] = useState(null);

  const [filter, setFilter] = useState("All");

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const totalDays = new Date(year, month + 1, 0).getDate();

  const firstDay = new Date(year, month, 1).getDay();

  const calendarDays = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: totalDays }, (_, i) => i + 1),
  ];

  const present = sessions.filter(
    (session) => session.status === "Present"
  ).length;

  const absent = sessions.filter(
    (session) => session.status === "Absent"
  ).length;

  const late = sessions.filter(
    (session) => session.status === "Late"
  ).length;

  const attendanceRate = sessions.length
    ? Math.round((present / sessions.length) * 100)
    : 0;

  const changeMonth = (direction) => {
    setCurrentDate(new Date(year, month + direction, 1));
    setSelectedDate(null);
  };

  const getSession = (day) => {
    if (!day) return null;

    const dateString = [
      year,
      String(month + 1).padStart(2, "0"),
      String(day).padStart(2, "0"),
    ].join("-");

    return sessions.find(
      (session) => session.date === dateString
    );
  };

  const filteredSessions = sessions.filter(
    (session) =>
      filter === "All" || session.status === filter
  );

  return (
    <DashboardLayout>
      <section className="attendance-page">

        <div className="attendance-intro">
          <div>
            <span className="attendance-label">
              YOUR PARTICIPATION
            </span>

            <h1>Attendance Management</h1>

            <p>
              Track your class attendance, participation,
              and session history.
            </p>
          </div>

          <div className="attendance-highlight">
            <span>ATTENDANCE RATE</span>
            <strong>{attendanceRate}%</strong>
          </div>
        </div>

        {/* Statistics */}

        <div className="attendance-stats">
          {[
            {
              label: "Total Sessions",
              value: sessions.length,
              detail: "Recorded classes",
            },
            {
              label: "Present",
              value: present,
              detail: "Attended sessions",
            },
            {
              label: "Absent",
              value: absent,
              detail: "Missed sessions",
            },
            {
              label: "Late",
              value: late,
              detail: "Late arrivals",
            },
          ].map((stat) => (
            <div className="attendance-stat" key={stat.label}>
              <span>{stat.label}</span>
              <h2>{stat.value}</h2>
              <p>{stat.detail}</p>
            </div>
          ))}
        </div>

        {/* Calendar */}

        <div className="attendance-calendar-card">
          <div className="attendance-card-header">
            <div>
              <span>MONTHLY OVERVIEW</span>
              <h2>
                {months[month]} {year}
              </h2>
            </div>

            <div className="attendance-month-actions">
              <button
                type="button"
                onClick={() => changeMonth(-1)}
                aria-label="Previous month"
              >
                ←
              </button>

              <button
                type="button"
                onClick={() => changeMonth(1)}
                aria-label="Next month"
              >
                →
              </button>
            </div>
          </div>

          <div className="attendance-calendar-grid">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
              (day) => (
                <div className="attendance-weekday" key={day}>
                  {day}
                </div>
              )
            )}

            {calendarDays.map((day, index) => {
              const session = getSession(day);

              return day ? (
                <button
                  type="button"
                  key={`${year}-${month}-${day}`}
                  className={`attendance-day ${
                    session ? session.status.toLowerCase() : ""
                  } ${
                    selectedDate === day ? "selected" : ""
                  }`}
                  onClick={() => setSelectedDate(day)}
                  aria-label={`${day} ${months[month]} ${year}${
                    session ? `, ${session.status}` : ", no recorded session"
                  }`}
                >
                  <span>{day}</span>
                  {session && (
                    <span className="attendance-day-dot" />
                  )}
                </button>
              ) : (
                <div key={`empty-${index}`} />
              );
            })}
          </div>

          <div className="attendance-legend">
            <span><i className="legend-present" /> Present</span>
            <span><i className="legend-absent" /> Absent</span>
            <span><i className="legend-late" /> Late</span>
            <span><i className="legend-empty" /> No Session</span>
          </div>

          {selectedDate && (
            <div className="attendance-selected">
              <strong>
                {selectedDate} {months[month]} {year}
              </strong>

              {getSession(selectedDate) ? (
                <p>
                  {getSession(selectedDate).title}
                  {" • "}
                  {getSession(selectedDate).status}
                </p>
              ) : (
                <p>No attendance record for this date.</p>
              )}
            </div>
          )}
        </div>

        {/* Attendance History */}

        <div className="attendance-history">
          <div className="attendance-history-header">
            <div>
              <span>SESSION RECORDS</span>
              <h2>Attendance History</h2>
            </div>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              aria-label="Filter attendance"
            >
              <option value="All">All Sessions</option>
              <option value="Present">Present</option>
              <option value="Absent">Absent</option>
              <option value="Late">Late</option>
            </select>
          </div>

          <div className="attendance-table-wrapper">
            <table className="attendance-table">
              <thead>
                <tr>
                  <th>Session</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Duration</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredSessions.map((session) => (
                  <tr key={session.id}>
                    <td>{session.title}</td>
                    <td>{session.date}</td>
                    <td>{session.time}</td>
                    <td>{session.duration}</td>
                    <td>
                      <span
                        className={`attendance-badge ${session.status.toLowerCase()}`}
                      >
                        {session.status}
                      </span>
                    </td>
                  </tr>
                ))}

                {filteredSessions.length === 0 && (
                  <tr>
                    <td colSpan="5" className="attendance-no-results">
                      No attendance records found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </section>
    </DashboardLayout>
  );
}

export default Attendance;
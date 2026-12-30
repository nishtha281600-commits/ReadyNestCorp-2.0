import { useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import "./WeeklyCalendar.css";

const weeklyData = [
  {
    week: 1,
    title: "Getting Started",
    description: "Introduction to full stack development.",
    activities: [
      {
        day: "Monday",
        title: "Internship Orientation",
        type: "Live Class",
        time: "6:00 PM",
        status: "Completed",
      },
      {
        day: "Wednesday",
        title: "Development Environment Setup",
        type: "Learning Activity",
        time: "Self-paced",
        status: "Completed",
      },
      {
        day: "Friday",
        title: "Week 1 Project Submission",
        type: "Project Deadline",
        time: "11:59 PM",
        status: "Completed",
      },
    ],
  },
  {
    week: 2,
    title: "Building Real Applications",
    description: "Developing a complete internship management platform.",
    activities: [
      {
        day: "Monday",
        title: "Week 2 Project Introduction",
        type: "Live Class",
        time: "6:00 PM",
        status: "Completed",
      },
      {
        day: "Wednesday",
        title: "Frontend Development",
        type: "Learning Activity",
        time: "Self-paced",
        status: "In Progress",
      },
      {
        day: "Friday",
        title: "Backend & Database Integration",
        type: "Learning Activity",
        time: "Self-paced",
        status: "Upcoming",
      },
      {
        day: "Sunday",
        title: "Week 2 Project Submission",
        type: "Project Deadline",
        time: "11:59 PM",
        status: "Upcoming",
      },
    ],
  },
  ...Array.from({ length: 6 }, (_, index) => ({
    week: index + 3,
    title: `Week ${index + 3} Activities`,
    description: "Upcoming internship learning activities.",
    activities: [],
  })),
];

function WeeklyCalendar() {
  const [selectedWeek, setSelectedWeek] = useState(2);

  const currentWeek = weeklyData.find(
    (item) => item.week === selectedWeek
  );

  const changeWeek = (direction) => {
    setSelectedWeek((previous) =>
      Math.min(8, Math.max(1, previous + direction))
    );
  };

  return (
    <DashboardLayout>
      <section className="calendar-page">
        <div className="calendar-intro">
          <div>
            <span className="calendar-label">
              YOUR INTERNSHIP SCHEDULE
            </span>

            <h1>Weekly Calendar</h1>

            <p>
              Stay organized with your weekly classes,
              activities, and project deadlines.
            </p>
          </div>

          <div className="calendar-week-indicator">
            CURRENTLY VIEWING
            <strong>WEEK {selectedWeek.toString().padStart(2, "0")}</strong>
          </div>
        </div>

        <div className="calendar-weeks">
          {weeklyData.map((item) => (
            <button
              key={item.week}
              type="button"
              className={`calendar-week-button ${
                selectedWeek === item.week ? "selected" : ""
              }`}
              onClick={() => setSelectedWeek(item.week)}
            >
              W{item.week}
            </button>
          ))}
        </div>

        <div className="calendar-main-card">
          <div className="calendar-card-header">
            <div>
              <span>WEEK {selectedWeek}</span>
              <h2>{currentWeek.title}</h2>
              <p>{currentWeek.description}</p>
            </div>

            <div className="calendar-navigation">
              <button
                type="button"
                onClick={() => changeWeek(-1)}
                disabled={selectedWeek === 1}
                aria-label="Previous week"
              >
                ←
              </button>

              <button
                type="button"
                onClick={() => changeWeek(1)}
                disabled={selectedWeek === 8}
                aria-label="Next week"
              >
                →
              </button>
            </div>
          </div>

          <div className="calendar-activities">
            {currentWeek.activities.length > 0 ? (
              currentWeek.activities.map((activity, index) => (
                <div className="calendar-activity" key={index}>
                  <div className="calendar-day">
                    {activity.day}
                  </div>

                  <div className="calendar-activity-info">
                    <span>{activity.type}</span>
                    <h3>{activity.title}</h3>
                    <p>{activity.time}</p>
                  </div>

                  <span
                    className={`calendar-status ${activity.status
                      .toLowerCase()
                      .replaceAll(" ", "-")}`}
                  >
                    {activity.status}
                  </span>
                </div>
              ))
            ) : (
              <div className="calendar-empty">
                <h3>Activities coming soon</h3>
                <p>
                  Your mentor will publish the schedule
                  for this week.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </DashboardLayout>
  );
}

export default WeeklyCalendar;
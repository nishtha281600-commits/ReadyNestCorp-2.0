import { useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import "./Notifications.css";

const initialNotifications = [
  {
    id: 1,
    type: "Project Review",
    title: "Week 1 Project Reviewed",
    message: "Your Week 1 project has been evaluated. You received 7/10.",
    date: "30 Dec 2026",
    read: false,
  },
  {
    id: 2,
    type: "Project",
    title: "Week 2 Project Available",
    message: "Your ReadyNestCorp Corporate App project is now available.",
    date: "30 Dec 2026",
    read: false,
  },
  {
    id: 3,
    type: "Class",
    title: "Training Lecture Completed",
    message: "Your latest internship training session has been completed.",
    date: "30 Dec 2026",
    read: true,
  },
  {
    id: 4,
    type: "Announcement",
    title: "Welcome to ReadyNestCorp",
    message: "Welcome to your internship learning workspace.",
    date: "23 Dec 2026",
    read: true,
  },
];

function Notifications() {
  const [notifications, setNotifications] = useState(() => {
    try {
      const saved = localStorage.getItem("readynest_notifications");
      return saved ? JSON.parse(saved) : initialNotifications;
    } catch {
      return initialNotifications;
    }
  });

  const [filter, setFilter] = useState("All");

  const saveNotifications = (updated) => {
    setNotifications(updated);
    localStorage.setItem(
      "readynest_notifications",
      JSON.stringify(updated)
    );
  };

  const markAsRead = (id) => {
    saveNotifications(
      notifications.map((notification) =>
        notification.id === id
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  const markAllRead = () => {
    saveNotifications(
      notifications.map((notification) => ({
        ...notification,
        read: true,
      }))
    );
  };

  const dismissNotification = (id) => {
    saveNotifications(
      notifications.filter((notification) => notification.id !== id)
    );
  };

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  const filteredNotifications = notifications.filter(
    (notification) => {
      if (filter === "Unread") return !notification.read;
      if (filter === "Read") return notification.read;
      return true;
    }
  );

  return (
    <DashboardLayout>
      <section className="notifications-page">

        <div className="notifications-intro">
          <div>
            <span className="notifications-label">
              STAY UPDATED
            </span>

            <h1>Notifications</h1>

            <p>
              Keep track of project updates, reviews,
              classes and important announcements.
            </p>
          </div>

          <div className="notifications-summary">
            <span>UNREAD NOTIFICATIONS</span>
            <strong>{unreadCount}</strong>
          </div>
        </div>

        <div className="notifications-toolbar">
          <div className="notifications-filters">
            {["All", "Unread", "Read"].map((item) => (
              <button
                type="button"
                key={item}
                className={filter === item ? "active" : ""}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="notifications-mark-all"
            onClick={markAllRead}
            disabled={unreadCount === 0}
          >
            Mark All as Read ✓
          </button>
        </div>

        <div className="notifications-list">
          {filteredNotifications.length > 0 ? (
            filteredNotifications.map((notification) => (
              <article
                className={`notification-card ${
                  notification.read ? "" : "unread"
                }`}
                key={notification.id}
              >
                <div className="notification-indicator">
                  {notification.read ? "✓" : "●"}
                </div>

                <div className="notification-content">
                  <div className="notification-meta">
                    <span>{notification.type}</span>
                    <time>{notification.date}</time>
                  </div>

                  <h2>{notification.title}</h2>
                  <p>{notification.message}</p>

                  <div className="notification-actions">
                    {!notification.read && (
                      <button
                        type="button"
                        onClick={() => markAsRead(notification.id)}
                      >
                        Mark as Read
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() =>
                        dismissNotification(notification.id)
                      }
                    >
                      Dismiss
                    </button>
                  </div>
                </div>
              </article>
            ))
          ) : (
            <div className="notifications-empty">
              <h3>No notifications found</h3>
              <p>You're all caught up!</p>
            </div>
          )}
        </div>

      </section>
    </DashboardLayout>
  );
}

export default Notifications;
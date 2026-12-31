import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import "./StudentAnnouncements.css";

const STORAGE_KEY = "readynest_announcements";

function StudentAnnouncements() {
  const [announcements, setAnnouncements] = useState([]);

  useEffect(() => {
    const loadAnnouncements = () => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        const parsed = saved ? JSON.parse(saved) : [];

        const published = Array.isArray(parsed)
          ? parsed.filter(
              (item) =>
                item.status === "Published" &&
                ["All Batches", "Winter Internship B1"].includes(
                  item.batch
                )
            )
          : [];

        setAnnouncements(published);
      } catch {
        setAnnouncements([]);
      }
    };

    loadAnnouncements();

    window.addEventListener("storage", loadAnnouncements);
    window.addEventListener("focus", loadAnnouncements);

    return () => {
      window.removeEventListener("storage", loadAnnouncements);
      window.removeEventListener("focus", loadAnnouncements);
    };
  }, []);

  return (
    <DashboardLayout>
      <section className="sa-page">
        <div className="sa-intro">
          <span className="sa-label">INTERNSHIP UPDATES</span>

          <h1>Announcements</h1>

          <p>
            Stay informed about important internship updates.
          </p>
        </div>

        {announcements.length ? (
          <div className="sa-list">
            {announcements.map((item) => (
              <article className="sa-card" key={item.id}>
                <div className="sa-meta">
                  <span
                    className={`sa-priority ${item.priority.toLowerCase()}`}
                  >
                    {item.priority}
                  </span>

                  <time>{item.createdAt}</time>
                </div>

                <h2>{item.title}</h2>
                <p>{item.message}</p>

                <span className="sa-batch">{item.batch}</span>
              </article>
            ))}
          </div>
        ) : (
          <div className="sa-empty">
            <h3>No announcements available</h3>
            <p>New internship updates will appear here.</p>
          </div>
        )}
      </section>
    </DashboardLayout>
  );
}

export default StudentAnnouncements;
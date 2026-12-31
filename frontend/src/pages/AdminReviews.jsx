import { useState } from "react";
import AdminLayout from "../layouts/AdminLayout";
import { getReviews, saveReviews } from "../services/reviewStore";
import "./AdminReviews.css";

const reviewers = ["Reviewer A", "Reviewer B", "Reviewer C"];

function AdminReviews() {
  const [submissions, setSubmissions] = useState(getReviews);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [message, setMessage] = useState("");

  const assignReviewer = (id, reviewer) => {
    const updated = submissions.map((item) => {
      if (item.id !== id || item.status === "Reviewed") return item;

      return {
        ...item,
        reviewer,
        status: reviewer ? "Assigned" : "Pending",
      };
    });

    setSubmissions(updated);
    saveReviews(updated);
    setMessage("Reviewer assignment saved locally.");
  };

  const filtered = submissions.filter((item) => {
    const query = search.toLowerCase();

    const matchesSearch =
      item.student.toLowerCase().includes(query) ||
      item.project.toLowerCase().includes(query);

    return (
      matchesSearch &&
      (filter === "All" || item.status === filter)
    );
  });

  const pending = submissions.filter(
    (item) => item.status === "Pending"
  ).length;

  const assigned = submissions.filter(
    (item) => item.status === "Assigned"
  ).length;

  const reviewed = submissions.filter(
    (item) => item.status === "Reviewed"
  ).length;

  return (
    <AdminLayout title="Review Assignments">
      <section className="review-management">
        <div className="review-management-heading">
          <span>PROJECT EVALUATION</span>
          <h1>Review Assignments</h1>
          <p>
            Assign reviewers and monitor student project evaluations.
          </p>
        </div>

        {message && (
          <p className="review-management-message" role="status">
            {message}
          </p>
        )}

        <div className="review-management-stats">
          {[
            ["Total Submissions", submissions.length],
            ["Pending", pending],
            ["Assigned", assigned],
            ["Reviewed", reviewed],
          ].map(([label, value]) => (
            <div className="review-management-stat" key={label}>
              <span>{label}</span>
              <h2>{value}</h2>
            </div>
          ))}
        </div>

        <div className="review-management-toolbar">
          <input
            type="search"
            placeholder="Search student or project..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Assigned">Assigned</option>
            <option value="Reviewed">Reviewed</option>
          </select>
        </div>

        <div className="review-management-list">
          {filtered.map((item) => (
            <article className="review-management-card" key={item.id}>
              <div className="review-management-top">
                <span>WEEK {String(item.week).padStart(2, "0")}</span>
                <span className="review-management-badge">
                  {item.status}
                </span>
              </div>

              <h2>{item.project}</h2>
              <p>{item.student} | {item.batch}</p>

              <div className="review-management-details">
                <span>Assigned Reviewer</span>

                <select
                  value={item.reviewer}
                  disabled={item.status === "Reviewed"}
                  onChange={(e) =>
                    assignReviewer(item.id, e.target.value)
                  }
                >
                  <option value="">Select Reviewer</option>

                  {reviewers.map((reviewer) => (
                    <option key={reviewer} value={reviewer}>
                      {reviewer}
                    </option>
                  ))}
                </select>
              </div>

              {item.status === "Reviewed" && (
                <div className="review-management-result">
                  <strong>Score: {item.score}/10</strong>
                  <p>{item.feedback}</p>
                </div>
              )}
            </article>
          ))}

          {filtered.length === 0 && (
            <div className="review-management-empty">
              No matching submissions found.
            </div>
          )}
        </div>
      </section>
    </AdminLayout>
  );
}

export default AdminReviews;
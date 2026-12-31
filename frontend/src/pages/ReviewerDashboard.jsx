import { useState } from "react";
import { Link } from "react-router-dom";
import { getReviews, saveReviews } from "../services/reviewStore";
import "./ReviewerDashboard.css";

const CURRENT_REVIEWER = "Reviewer A";

function ReviewerDashboard() {
  const [submissions, setSubmissions] = useState(getReviews);
  const [selected, setSelected] = useState(null);
  const [scores, setScores] = useState({
    ui: "",
    features: "",
    backend: "",
    deployment: "",
  });
  const [feedback, setFeedback] = useState("");
  const [message, setMessage] = useState("");

  const assigned = submissions.filter(
    (item) =>
      item.reviewer === CURRENT_REVIEWER &&
      item.status === "Assigned"
  );

  const openReview = (submission) => {
    setSelected(submission);
    setScores({
      ui: "",
      features: "",
      backend: "",
      deployment: "",
    });
    setFeedback("");
    setMessage("");
  };

  const publishReview = (event) => {
    event.preventDefault();

    const limits = {
      ui: 3,
      features: 3,
      backend: 3,
      deployment: 1,
    };

    const valid = Object.entries(limits).every(
      ([key, max]) =>
        scores[key] !== "" &&
        Number.isFinite(Number(scores[key])) &&
        Number(scores[key]) >= 0 &&
        Number(scores[key]) <= max
    );

    if (!valid || !feedback.trim()) {
      setMessage("Enter valid marks and reviewer feedback.");
      return;
    }

    const total = Object.values(scores).reduce(
      (sum, value) => sum + Number(value),
      0
    );

    const updated = submissions.map((item) =>
      item.id === selected.id
        ? {
            ...item,
            status: "Reviewed",
            score: Math.round(total * 100) / 100,
            feedback: feedback.trim(),
            breakdown: { ...scores },
          }
        : item
    );

    setSubmissions(updated);
    saveReviews(updated);
    setSelected(null);
    setMessage("Review published locally.");
  };

  return (
    <main className="reviewer-page">
      <header className="reviewer-header">
        <Link to="/" className="reviewer-brand">
          ReadyNest<span>Corp.</span>
        </Link>

        <div>
          <strong>Reviewer Workspace</strong>
          <Link to="/login">Sign Out ↗</Link>
        </div>
      </header>

      <div className="reviewer-container">
        <div className="reviewer-intro">
          <span>PROJECT EVALUATION</span>
          <h1>Reviewer Dashboard</h1>
          <p>
            Evaluate assigned student projects and publish feedback.
          </p>
        </div>

        {message && (
          <p className="reviewer-message" role="status">
            {message}
          </p>
        )}

        <div className="reviewer-stats">
          <div>
            <span>Assigned Reviews</span>
            <h2>{assigned.length}</h2>
          </div>

          <div>
            <span>Completed Reviews</span>
            <h2>
              {submissions.filter(
                (item) =>
                  item.reviewer === CURRENT_REVIEWER &&
                  item.status === "Reviewed"
              ).length}
            </h2>
          </div>
        </div>

        <div className="reviewer-list">
          {assigned.map((item) => (
            <article className="reviewer-card" key={item.id}>
              <span>WEEK {item.week}</span>

              <h2>{item.project}</h2>
              <p>{item.student} | {item.batch}</p>

              <div className="reviewer-links">
                {item.github && (
                  <a href={item.github} target="_blank" rel="noopener noreferrer">
                    GitHub ↗
                  </a>
                )}

                {item.live && (
                  <a href={item.live} target="_blank" rel="noopener noreferrer">
                    Live Project ↗
                  </a>
                )}

                {!item.github && !item.live && (
                  <p>No project links available in demo data.</p>
                )}
              </div>

              <button type="button" onClick={() => openReview(item)}>
                Evaluate Project ↗
              </button>
            </article>
          ))}

          {assigned.length === 0 && (
            <div className="reviewer-empty">
              No pending reviews assigned to Reviewer A.
            </div>
          )}
        </div>

        {selected && (
          <div className="reviewer-overlay">
            <div
              className="reviewer-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="reviewer-modal-title"
            >
              <button
                type="button"
                className="reviewer-close"
                onClick={() => setSelected(null)}
                aria-label="Close review form"
              >
                ×
              </button>

              <span>PROJECT EVALUATION</span>
              <h2 id="reviewer-modal-title">{selected.project}</h2>
              <p>{selected.student}</p>

              <form onSubmit={publishReview}>
                {[
                  ["ui", "UI Design", 3],
                  ["features", "Features", 3],
                  ["backend", "Backend + Database", 3],
                  ["deployment", "Deployment", 1],
                ].map(([key, label, max]) => (
                  <div className="reviewer-field" key={key}>
                    <label htmlFor={`score-${key}`}>
                      {label} (0–{max})
                    </label>

                    <input
                      id={`score-${key}`}
                      type="number"
                      min="0"
                      max={max}
                      step="0.5"
                      value={scores[key]}
                      onChange={(e) =>
                        setScores((previous) => ({
                          ...previous,
                          [key]: e.target.value,
                        }))
                      }
                      required
                    />
                  </div>
                ))}

                <div className="reviewer-field">
                  <label htmlFor="review-feedback">Reviewer Feedback</label>

                  <textarea
                    id="review-feedback"
                    rows="5"
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    required
                  />
                </div>

                <button type="submit" className="reviewer-publish">
                  Publish Review ↗
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

export default ReviewerDashboard;
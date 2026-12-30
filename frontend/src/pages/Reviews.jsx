import DashboardLayout from "../layouts/DashboardLayout";
import "./Reviews.css";

const reviews = [
  {
    week: 1,
    title: "Full Stack Development",
    score: 7,
    total: 10,
    status: "Reviewed",
    categories: [
      { name: "Project Planning", score: 1.5, total: 2 },
      { name: "GitHub Setup", score: 1.5, total: 2 },
      { name: "UI & Database", score: 1.5, total: 2 },
      { name: "Frontend", score: 1.5, total: 2 },
      { name: "REST API", score: 1, total: 2 },
    ],
    feedback:
      "Good effort on your first project. Continue improving code organization and project implementation.",
    improvements: [
      "Improve code organization",
      "Test all features carefully",
      "Strengthen backend integration",
    ],
  },
  {
    week: 2,
    title: "ReadyNestCorp Corporate App",
    score: null,
    total: 10,
    status: "Pending Review",
    categories: [],
    feedback: null,
    improvements: [],
  },
];

function Reviews() {
  const reviewedProjects = reviews.filter(
    (review) => review.score !== null
  );

  const average =
    reviewedProjects.length > 0
      ? (
          reviewedProjects.reduce(
            (sum, review) => sum + review.score,
            0
          ) / reviewedProjects.length
        ).toFixed(1)
      : "0";

  return (
    <DashboardLayout>
      <section className="reviews-page">
        <div className="reviews-intro">
          <div>
            <span className="reviews-label">
              YOUR PERFORMANCE
            </span>

            <h1>Reviews & Feedback</h1>

            <p>
              Understand your progress, learn from feedback,
              and keep improving every week.
            </p>
          </div>

          <div className="reviews-summary">
            <span>AVERAGE SCORE</span>
            <strong>{average}/10</strong>
          </div>
        </div>

        <div className="reviews-list">
          {reviews.map((review) => (
            <article className="review-card" key={review.week}>
              <div className="review-card-header">
                <div>
                  <span>WEEK {String(review.week).padStart(2, "0")}</span>
                  <h2>{review.title}</h2>
                </div>

                <span
                  className={`review-badge ${
                    review.score !== null ? "reviewed" : "pending"
                  }`}
                >
                  {review.status}
                </span>
              </div>

              {review.score !== null ? (
                <>
                  <div className="review-score-section">
                    <div className="review-big-score">
                      {review.score}
                      <span>/{review.total}</span>
                    </div>

                    <div className="review-score-progress">
                      <div
                        style={{
                          width: `${
                            (review.score / review.total) * 100
                          }%`,
                        }}
                      ></div>
                    </div>
                  </div>

                  <div className="review-categories">
                    <h3>Evaluation Breakdown</h3>

                    {review.categories.map((category) => (
                      <div
                        className="review-category"
                        key={category.name}
                      >
                        <span>{category.name}</span>

                        <div className="review-category-bar">
                          <div
                            style={{
                              width: `${
                                (category.score / category.total) * 100
                              }%`,
                            }}
                          ></div>
                        </div>

                        <strong>
                          {category.score}/{category.total}
                        </strong>
                      </div>
                    ))}
                  </div>

                  <div className="review-feedback">
                    <h3>Reviewer Feedback</h3>
                    <p>{review.feedback}</p>
                  </div>

                  <div className="review-improvements">
                    <h3>Areas for Improvement</h3>

                    <ul>
                      {review.improvements.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </>
              ) : (
                <div className="review-pending-message">
                  <h3>Review not available yet</h3>
                  <p>
                    Your project evaluation will appear here
                    once the reviewer publishes the results.
                  </p>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>
    </DashboardLayout>
  );
}

export default Reviews;
const STORAGE_KEY = "readynest_review_assignments";

const initialSubmissions = [
  {
    id: 1,
    student: "Nishtha Sharma",
    batch: "Winter Internship B1",
    week: 1,
    project: "Full Stack Development",
    github: "",
    live: "",
    reviewer: "Reviewer A",
    status: "Reviewed",
    score: 7,
    feedback: "Week 1 project evaluated.",
  },
  {
    id: 2,
    student: "Nishtha Sharma",
    batch: "Winter Internship B1",
    week: 2,
    project: "ReadyNestCorp Corporate App",
    github: "",
    live: "",
    reviewer: "",
    status: "Pending",
    score: null,
    feedback: "",
  },
  {
    id: 3,
    student: "Student A",
    batch: "Winter Internship B1",
    week: 2,
    project: "Corporate Web Application",
    github: "",
    live: "",
    reviewer: "",
    status: "Pending",
    score: null,
    feedback: "",
  },
];

export function getReviews() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : initialSubmissions;

    return Array.isArray(parsed) ? parsed : initialSubmissions;
  } catch {
    return initialSubmissions;
  }
}

export function saveReviews(reviews) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
  window.dispatchEvent(new Event("reviewsUpdated"));
}
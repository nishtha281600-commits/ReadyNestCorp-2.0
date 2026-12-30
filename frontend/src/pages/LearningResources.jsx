import { useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import "./LearningResources.css";

const resources = [
  {
    id: 1,
    title: "React Fundamentals",
    description: "Learn components, props, state and React basics.",
    type: "Video",
    week: 1,
    url: "https://react.dev/learn",
  },
  {
    id: 2,
    title: "JavaScript Documentation",
    description: "Reference material for modern JavaScript.",
    type: "Document",
    week: 1,
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
  },
  {
    id: 3,
    title: "Vite Documentation",
    description: "Understand frontend tooling and project setup.",
    type: "Document",
    week: 2,
    url: "https://vite.dev/guide/",
  },
  {
    id: 4,
    title: "React Router Guide",
    description: "Learn navigation and routing in React applications.",
    type: "Code",
    week: 2,
    url: "https://reactrouter.com/",
  },
];

const filters = ["All", "Video", "Document", "Slides", "Code"];

function LearningResources() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedWeek, setSelectedWeek] = useState("All");

  const filteredResources = resources.filter((resource) => {
    const matchesType =
      activeFilter === "All" || resource.type === activeFilter;

    const matchesWeek =
      selectedWeek === "All" ||
      resource.week === Number(selectedWeek);

    const matchesSearch =
      resource.title.toLowerCase().includes(search.toLowerCase()) ||
      resource.description.toLowerCase().includes(search.toLowerCase());

    return matchesType && matchesWeek && matchesSearch;
  });

  return (
    <DashboardLayout>
      <section className="resources-page">
        <div className="resources-intro">
          <div>
            <span className="resources-label">
              YOUR LEARNING LIBRARY
            </span>

            <h1>Learning Resources</h1>

            <p>
              Explore useful materials to support your
              internship journey.
            </p>
          </div>

          <div className="resources-summary">
            <span>AVAILABLE RESOURCES</span>
            <strong>{resources.length}</strong>
          </div>
        </div>

        <div className="resources-toolbar">
          <input
            type="search"
            placeholder="Search learning resources..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="Search resources"
          />

          <select
            value={selectedWeek}
            onChange={(event) => setSelectedWeek(event.target.value)}
            aria-label="Filter by week"
          >
            <option value="All">All Weeks</option>
            {Array.from({ length: 8 }, (_, index) => (
              <option key={index + 1} value={index + 1}>
                Week {index + 1}
              </option>
            ))}
          </select>
        </div>

        <div className="resources-filters">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={activeFilter === filter ? "active" : ""}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        {filteredResources.length > 0 ? (
          <div className="resources-grid">
            {filteredResources.map((resource) => (
              <article className="resource-card" key={resource.id}>
                <div className="resource-card-top">
                  <span>WEEK {String(resource.week).padStart(2, "0")}</span>
                  <span className="resource-type">{resource.type}</span>
                </div>

                <div className="resource-icon">
                  {resource.type === "Video"
                    ? "▶"
                    : resource.type === "Code"
                    ? "</>"
                    : resource.type === "Slides"
                    ? "▣"
                    : "▤"}
                </div>

                <h2>{resource.title}</h2>
                <p>{resource.description}</p>

                <a
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="resource-open"
                >
                  Open Resource ↗
                </a>
              </article>
            ))}
          </div>
        ) : (
          <div className="resources-empty">
            <h3>No resources found</h3>
            <p>Try another search, week, or category.</p>
          </div>
        )}
      </section>
    </DashboardLayout>
  );
}

export default LearningResources;
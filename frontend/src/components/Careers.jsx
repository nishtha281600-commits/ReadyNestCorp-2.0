import { useState } from "react";
import "./Careers.css";

const opportunities = [
  {
    id: 1,
    title: "Full Stack Development",
    category: "DEVELOPMENT",
    description:
      "Build modern web applications and gain practical experience with frontend, backend, and databases.",
    skills: ["React", "Node.js", "Database"],
  },
  {
    id: 2,
    title: "Frontend Development",
    category: "DEVELOPMENT",
    description:
      "Create responsive and user-friendly interfaces using modern frontend technologies.",
    skills: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: 3,
    title: "UI/UX Design",
    category: "DESIGN",
    description:
      "Design intuitive digital experiences, wireframes, and modern user interfaces.",
    skills: ["Figma", "Wireframing", "Prototyping"],
  },
];

function Careers() {
  const [selectedRole, setSelectedRole] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    education: "",
    message: "",
  });

  const [resume, setResume] = useState(null);

  const handleApply = (role) => {
    setSelectedRole(role);
    setShowForm(true);
    setSubmitted(false);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!resume) {
      alert("Please upload your resume.");
      return;
    }

    setSubmitted(true);
    setShowForm(false);

    setFormData({
      name: "",
      email: "",
      phone: "",
      education: "",
      message: "",
    });

    setResume(null);
  };

  return (
    <section className="careers-section" id="careers">
      <div className="careers-container">

        <div className="careers-header">
          <span className="careers-label">
            YOUR NEXT OPPORTUNITY
          </span>

          <h2>
            Start building
            <br />
            <span>your future.</span>
          </h2>

          <p>
            Explore internship opportunities designed to help
            you develop practical skills, work on meaningful
            projects, and grow professionally.
          </p>
        </div>

        <div className="opportunities-grid">
          {opportunities.map((opportunity) => (
            <article
              className="opportunity-card"
              key={opportunity.id}
            >
              <div className="opportunity-top">
                <span className="opportunity-category">
                  {opportunity.category}
                </span>

                <span className="opportunity-arrow">↗</span>
              </div>

              <h3>{opportunity.title}</h3>

              <p>{opportunity.description}</p>

              <div className="opportunity-skills">
                {opportunity.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>

              <button
                className="apply-button"
                onClick={() => handleApply(opportunity.title)}
              >
                Apply Now ↗
              </button>
            </article>
          ))}
        </div>

        {submitted && (
          <div className="application-success" role="status">
            Application form completed successfully!
            Backend submission will be connected soon.
          </div>
        )}

        {showForm && (
          <div className="application-overlay">
            <div className="application-modal">

              <button
                className="modal-close"
                onClick={() => setShowForm(false)}
                aria-label="Close application form"
              >
                ×
              </button>

              <span className="careers-label">
                INTERNSHIP APPLICATION
              </span>

              <h3>Apply for {selectedRole}</h3>

              <form onSubmit={handleSubmit}>

                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your full name"
                  />
                </div>

                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Enter your email"
                  />
                </div>

                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="Enter your phone number"
                  />
                </div>

                <div className="form-group">
                  <label>Education</label>
                  <input
                    type="text"
                    name="education"
                    value={formData.education}
                    onChange={handleChange}
                    required
                    placeholder="Your current qualification"
                  />
                </div>

                <div className="form-group">
                  <label>Why do you want to join?</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    placeholder="Tell us about your interest"
                  />
                </div>

                <div className="form-group">
                  <label>Upload Resume (PDF)</label>
                  <input
                    type="file"
                    accept=".pdf"
                    onChange={(event) =>
                      setResume(event.target.files[0])
                    }
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="submit-application"
                >
                  Submit Application ↗
                </button>

              </form>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}

export default Careers;
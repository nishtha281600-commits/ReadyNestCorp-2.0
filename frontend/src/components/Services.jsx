import "./Services.css";

const services = [
  {
    number: "01",
    icon: "🎓",
    title: "Internship Programs",
    description:
      "Structured internship experiences designed to help students gain practical industry knowledge.",
    tag: "LEARN",
  },
  {
    number: "02",
    icon: "💻",
    title: "Real-World Projects",
    description:
      "Build meaningful projects, apply technical skills, and create a portfolio that demonstrates your abilities.",
    tag: "BUILD",
  },
  {
    number: "03",
    icon: "✦",
    title: "Expert Mentorship",
    description:
      "Receive guidance, feedback, and support throughout your professional learning journey.",
    tag: "CONNECT",
  },
  {
    number: "04",
    icon: "↗",
    title: "Career Development",
    description:
      "Develop essential skills, improve your confidence, and prepare for future career opportunities.",
    tag: "GROW",
  },
];

function Services() {
  return (
    <section className="services-section" id="services">
      <div className="services-container">

        <div className="services-header">
          <div>
            <span className="services-label">WHAT WE OFFER</span>

            <h2>
              Everything you need
              <br />
              <span>to grow.</span>
            </h2>
          </div>

          <p>
            Explore opportunities designed to transform
            learning into practical experience and
            meaningful professional growth.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <div className="service-top">
                <span className="service-number">{service.number}</span>
                <span className="service-icon">{service.icon}</span>
              </div>

              <div className="service-content">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>

              <div className="service-bottom">
                <span className="service-tag">{service.tag}</span>
                <span className="service-arrow">↗</span>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Services;
import "./About.css";

function About() {
  const features = [
    {
      number: "01",
      title: "Real-World Learning",
      description:
        "Gain practical experience by working on meaningful projects and real-world challenges.",
    },
    {
      number: "02",
      title: "Mentor Guidance",
      description:
        "Learn with support from experienced mentors throughout your internship journey.",
    },
    {
      number: "03",
      title: "Career Growth",
      description:
        "Build your skills, strengthen your portfolio, and prepare for professional opportunities.",
    },
  ];

  return (
    <section className="about-section" id="about">
      <div className="about-container">

        <div className="about-left">
          <span className="about-label">WHO WE ARE</span>

          <h2>
            Building tomorrow's
            <span> talent, today.</span>
          </h2>

          <p>
            ReadyNestCorp is a platform focused on helping
            aspiring professionals develop practical skills
            through structured learning and real-world projects.
          </p>

          <p>
            We believe meaningful learning happens when
            knowledge meets experience. Our approach combines
            guided mentorship, hands-on projects, and continuous
            progress tracking.
          </p>

          <a href="#services" className="about-button">
            Explore Our Approach ↗
          </a>
        </div>

        <div className="about-right">
          {features.map((feature) => (
            <div className="about-card" key={feature.number}>
              <span className="about-card-number">
                {feature.number}
              </span>

              <div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>

              <span className="about-card-arrow">↗</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default About;
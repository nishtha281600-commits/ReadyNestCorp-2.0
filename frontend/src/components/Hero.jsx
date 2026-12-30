import "./Hero.css";

function Hero() {
  return (
    <section className="hero-section" id="home">

      <div className="hero-content">

        <span className="hero-badge">
          ✦ LEARN • BUILD • GROW
        </span>

        <h1>
          Your journey to
          <br />
          <span>something great.</span>
        </h1>

        <p className="hero-description">
          Learn new skills, build real-world projects,
          and grow your career with ReadyNestCorp.

          A modern platform designed to make
          your internship journey meaningful.
        </p>

        <div className="hero-actions">

          <a href="#about" className="hero-primary">
            Explore Opportunities ↗
          </a>

          <a href="#services" className="hero-secondary">
            Discover More →
          </a>

        </div>

        <div className="hero-bottom">

          <div className="hero-divider"></div>

          <p>
            A better way to learn, collaborate
            and grow professionally.
          </p>

        </div>

      </div>

      <div className="hero-visual">

        <div className="visual-card">

          <div className="visual-header">
            <span className="visual-dot"></span>
            YOUR WORKSPACE
          </div>

          <h2>Make progress.<br />Every week.</h2>

          <div className="progress-item">
            <span>Learn</span>
            <div className="progress-track">
              <div className="progress-fill progress-one"></div>
            </div>
          </div>

          <div className="progress-item">
            <span>Build</span>
            <div className="progress-track">
              <div className="progress-fill progress-two"></div>
            </div>
          </div>

          <div className="progress-item">
            <span>Grow</span>
            <div className="progress-track">
              <div className="progress-fill progress-three"></div>
            </div>
          </div>

          <div className="visual-footer">
            <span>YOUR JOURNEY</span>
            <span>↗</span>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;
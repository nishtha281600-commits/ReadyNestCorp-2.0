import { useState } from "react";
import "./Login.css";
import { Link } from "react-router-dom";

function Login({ onBack }) {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    // Authentication will be connected to the backend later.
    setMessage(
      "Login UI is ready! Authentication will be connected soon."
    );
  };

  return (
    <main className="login-page">
      <div className="login-wrapper">

        <div className="login-welcome">
          <div className="login-brand">
            <span className="login-brand-icon">R</span>
            <span>
              ReadyNest<span className="login-brand-accent">Corp.</span>
            </span>
          </div>

          <div className="login-welcome-content">
            <span className="login-eyebrow">
              LEARN • BUILD • GROW
            </span>

            <h1>
              Welcome
              <br />
              <span>back.</span>
            </h1>

            <p className="login-welcome-title">
              Your journey continues.
            </p>

            <p className="login-welcome-description">
              Access your workspace, track your progress,
              manage projects, and continue building your future.
            </p>
          </div>

          <div className="login-welcome-footer">
            <span>READY NEST CORP.</span>
            <span>YOUR GROWTH WORKSPACE ↗</span>
          </div>
        </div>

        <div className="login-form-side">
          <div className="login-card">
            <span className="login-card-label">
              WELCOME BACK
            </span>

            <h2>Sign in to your account</h2>

            <p className="login-card-description">
              Enter your credentials to access your dashboard.
            </p>

            <form onSubmit={handleSubmit}>
              <div className="login-field">
                <label htmlFor="login-email">
                  Email Address
                </label>

                <input
                  id="login-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />
              </div>

              <div className="login-field">
                <div className="login-password-label">
                  <label htmlFor="login-password">
                    Password
                  </label>
                </div>

                <div className="login-password-wrapper">
                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                  />

                  <button
                    type="button"
                    className="login-toggle-password"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword
                        ? "Hide password"
                        : "Show password"
                    }
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              <div className="login-options">
                <label className="login-remember">
                  <input type="checkbox" />
                  <span>Remember me</span>
                </label>

                <span className="login-forgot">
                  Forgot password?
                </span>
              </div>

              <button type="submit" className="login-submit">
                Sign In <span>↗</span>
              </button>

              {message && (
                <p className="login-message" role="status">
                  {message}
                </p>
              )}
            </form>

            <div className="login-bottom">
              <p>
                New to ReadyNestCorp?
                <span> Contact your administrator.</span>
              </p>

              <Link to="/" className="login-back">
  ← Back to Home
</Link>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}

export default Login;
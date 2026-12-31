import { useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import "./Profile.css";

const defaultProfile = {
  name: "Nishtha Sharma",
  email: "student@example.com",
  phone: "",
  bio: "",
  batch: "Winter Internship B1",
  role: "Student",
  timezone: "Asia/Kolkata",
  skills: ["React", "JavaScript", "Node.js"],
};

function Profile() {
  const [profile, setProfile] = useState(() => {
    try {
      const saved = localStorage.getItem("readynest_profile");
      return saved ? { ...defaultProfile, ...JSON.parse(saved) } : defaultProfile;
    } catch {
      return defaultProfile;
    }
  });

  const [skillInput, setSkillInput] = useState("");
  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));

    setMessage("");
  };

  const addSkill = () => {
    const skill = skillInput.trim();

    if (!skill) return;

    const exists = profile.skills.some(
      (item) => item.toLowerCase() === skill.toLowerCase()
    );

    if (!exists) {
      setProfile((previous) => ({
        ...previous,
        skills: [...previous.skills, skill],
      }));
    }

    setSkillInput("");
    setMessage("");
  };

  const removeSkill = (skill) => {
    setProfile((previous) => ({
      ...previous,
      skills: previous.skills.filter((item) => item !== skill),
    }));

    setMessage("");
  };

  const saveProfile = (event) => {
    event.preventDefault();

    localStorage.setItem(
      "readynest_profile",
      JSON.stringify(profile)
    );

    setMessage("Profile saved locally! Backend sync is pending.");
  };

  const resetProfile = () => {
    try {
      const saved = localStorage.getItem("readynest_profile");

      setProfile(
        saved
          ? { ...defaultProfile, ...JSON.parse(saved) }
          : defaultProfile
      );
    } catch {
      setProfile(defaultProfile);
    }

    setSkillInput("");
    setMessage("Unsaved changes discarded.");
  };

  const initials = profile.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase() || "ST";

  return (
    <DashboardLayout>
      <section className="profile-page">

        <div className="profile-intro">
          <div>
            <span className="profile-label">
              YOUR ACCOUNT
            </span>

            <h1>Profile & Settings</h1>

            <p>
              Manage your personal information and
              internship profile.
            </p>
          </div>

          <div className="profile-summary">
            <span>ACCOUNT TYPE</span>
            <strong>STUDENT</strong>
          </div>
        </div>

        <div className="profile-grid">

          {/* Profile Preview */}

          <div className="profile-preview">
            <div className="profile-avatar">
              {initials}
            </div>

            <h2>{profile.name || "Student"}</h2>
            <p>{profile.email}</p>

            <span className="profile-role">
              {profile.role}
            </span>

            <div className="profile-divider"></div>

            <div className="profile-info-row">
              <span>Internship Batch</span>
              <strong>{profile.batch}</strong>
            </div>

            <div className="profile-info-row">
              <span>Timezone</span>
              <strong>{profile.timezone}</strong>
            </div>

            <div className="profile-info-row">
              <span>Skills</span>
              <strong>{profile.skills.length}</strong>
            </div>

            <div className="profile-security-note">
              <strong>Account Security</strong>
              <p>
                Password management will be available
                after secure authentication is connected.
              </p>
            </div>
          </div>

          {/* Edit Form */}

          <div className="profile-form-card">
            <div className="profile-form-header">
              <span>PERSONAL INFORMATION</span>
              <span>↗</span>
            </div>

            <h2>Edit Your Profile</h2>

            {message && (
              <div className="profile-message" role="status">
                {message}
              </div>
            )}

            <form onSubmit={saveProfile}>
              <div className="profile-form-row">
                <div className="profile-field">
                  <label htmlFor="profile-name">Full Name</label>
                  <input
                    id="profile-name"
                    type="text"
                    name="name"
                    value={profile.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="profile-field">
                  <label htmlFor="profile-phone">Phone Number</label>
                  <input
                    id="profile-phone"
                    type="tel"
                    name="phone"
                    value={profile.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                  />
                </div>
              </div>

              <div className="profile-field">
                <label htmlFor="profile-email">Email Address</label>
                <input
                  id="profile-email"
                  type="email"
                  value={profile.email}
                  disabled
                />
                <small>Email changes require account verification.</small>
              </div>

              <div className="profile-field">
                <label htmlFor="profile-bio">About You</label>
                <textarea
                  id="profile-bio"
                  name="bio"
                  rows="4"
                  value={profile.bio}
                  onChange={handleChange}
                  placeholder="Tell us about yourself..."
                  maxLength={500}
                />
              </div>

              <div className="profile-field">
                <label htmlFor="profile-timezone">Preferred Timezone</label>
                <select
                  id="profile-timezone"
                  name="timezone"
                  value={profile.timezone}
                  onChange={handleChange}
                >
                  <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                  <option value="UTC">UTC</option>
                  <option value="Europe/London">Europe/London</option>
                  <option value="America/New_York">America/New_York</option>
                </select>
              </div>

              <div className="profile-skills-section">
                <label htmlFor="profile-skill">Technical Skills</label>

                <div className="profile-skill-input">
                  <input
                    id="profile-skill"
                    type="text"
                    value={skillInput}
                    onChange={(event) =>
                      setSkillInput(event.target.value)
                    }
                    placeholder="Add a skill"
                    maxLength={40}
                  />

                  <button type="button" onClick={addSkill}>
                    Add +
                  </button>
                </div>

                <div className="profile-skills">
                  {profile.skills.map((skill) => (
                    <span key={skill}>
                      {skill}

                      <button
                        type="button"
                        onClick={() => removeSkill(skill)}
                        aria-label={`Remove ${skill}`}
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <div className="profile-form-actions">
                <button
                  type="button"
                  className="profile-reset"
                  onClick={resetProfile}
                >
                  Discard Changes
                </button>

                <button
                  type="submit"
                  className="profile-save"
                >
                  Save Profile ↗
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </DashboardLayout>
  );
}

export default Profile;
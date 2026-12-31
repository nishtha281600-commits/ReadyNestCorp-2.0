import { useState } from "react";
import AdminLayout from "../layouts/AdminLayout";
import "./AdminSettings.css";

const STORAGE_KEY = "readynest_admin_settings";

const defaultSettings = {
  adminName: "Admin / Mentor",
  adminEmail: "admin@example.com",
  adminPhone: "",

  platformName: "ReadyNestCorp 2.0",
  internshipDuration: "8",
  timezone: "Asia/Kolkata",

  allowResubmission: true,
  requireGithub: true,
  requireLiveUrl: true,

  submissionAlerts: true,
  reviewAlerts: true,
  studentActivityAlerts: false,
};

function AdminSettings() {
  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : {};

      return { ...defaultSettings, ...parsed };
    } catch {
      return defaultSettings;
    }
  });

  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setSettings((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));

    setMessage("");
  };

  const saveSettings = (event) => {
    event.preventDefault();

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(settings)
    );

    setMessage("Settings saved locally! Backend sync is pending.");
  };

  const discardChanges = () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : {};

      setSettings({ ...defaultSettings, ...parsed });
    } catch {
      setSettings(defaultSettings);
    }

    setMessage("Unsaved changes discarded.");
  };

  const initials = settings.adminName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase() || "AM";

  return (
    <AdminLayout title="Admin Settings">
      <section className="aset-page">

        <div className="aset-intro">
          <div>
            <span className="aset-label">
              PLATFORM CONFIGURATION
            </span>

            <h1>Admin Settings</h1>

            <p>
              Manage your administrator profile,
              platform preferences and internship settings.
            </p>
          </div>

          <div className="aset-summary">
            <span>ACCOUNT ROLE</span>
            <strong>ADMIN</strong>
          </div>
        </div>

        {message && (
          <div className="aset-message" role="status">
            {message}
          </div>
        )}

        <div className="aset-grid">

          {/* Admin Profile Preview */}

          <aside className="aset-profile">
            <div className="aset-avatar">
              {initials}
            </div>

            <h2>{settings.adminName || "Admin"}</h2>
            <p>{settings.adminEmail}</p>

            <span className="aset-role">
              Admin / Mentor
            </span>

            <div className="aset-divider"></div>

            <div className="aset-profile-row">
              <span>Platform</span>
              <strong>{settings.platformName}</strong>
            </div>

            <div className="aset-profile-row">
              <span>Internship Duration</span>
              <strong>{settings.internshipDuration} Weeks</strong>
            </div>

            <div className="aset-profile-row">
              <span>Timezone</span>
              <strong>{settings.timezone}</strong>
            </div>

            <div className="aset-security">
              <strong>Account Security</strong>

              <p>
                Password changes and secure role permissions
                will be available after backend authentication
                is connected.
              </p>

              <span>SECURITY SETUP PENDING</span>
            </div>
          </aside>

          {/* Settings Form */}

          <div className="aset-form-card">
            <div className="aset-form-heading">
              <span>ACCOUNT & PLATFORM SETTINGS</span>
              <span>↗</span>
            </div>

            <h2>Manage Settings</h2>

            <form onSubmit={saveSettings}>

              {/* Admin Profile */}

              <div className="aset-section">
                <h3>Administrator Profile</h3>

                <div className="aset-form-row">
                  <div className="aset-field">
                    <label htmlFor="aset-name">
                      Full Name
                    </label>

                    <input
                      id="aset-name"
                      name="adminName"
                      value={settings.adminName}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="aset-field">
                    <label htmlFor="aset-phone">
                      Phone Number
                    </label>

                    <input
                      id="aset-phone"
                      type="tel"
                      name="adminPhone"
                      value={settings.adminPhone}
                      onChange={handleChange}
                      placeholder="Enter phone number"
                    />
                  </div>
                </div>

                <div className="aset-field">
                  <label htmlFor="aset-email">
                    Email Address
                  </label>

                  <input
                    id="aset-email"
                    type="email"
                    name="adminEmail"
                    value={settings.adminEmail}
                    disabled
                  />

                  <small>
                    Email changes require account verification.
                  </small>
                </div>
              </div>

              {/* Platform Configuration */}

              <div className="aset-section">
                <h3>Platform Configuration</h3>

                <div className="aset-field">
                  <label htmlFor="aset-platform">
                    Platform Name
                  </label>

                  <input
                    id="aset-platform"
                    name="platformName"
                    value={settings.platformName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="aset-form-row">
                  <div className="aset-field">
                    <label htmlFor="aset-duration">
                      Internship Duration
                    </label>

                    <select
                      id="aset-duration"
                      name="internshipDuration"
                      value={settings.internshipDuration}
                      onChange={handleChange}
                    >
                      <option value="4">4 Weeks</option>
                      <option value="6">6 Weeks</option>
                      <option value="8">8 Weeks</option>
                      <option value="12">12 Weeks</option>
                    </select>
                  </div>

                  <div className="aset-field">
                    <label htmlFor="aset-timezone">
                      Default Timezone
                    </label>

                    <select
                      id="aset-timezone"
                      name="timezone"
                      value={settings.timezone}
                      onChange={handleChange}
                    >
                      <option value="Asia/Kolkata">
                        Asia/Kolkata (IST)
                      </option>

                      <option value="UTC">UTC</option>

                      <option value="Europe/London">
                        Europe/London
                      </option>

                      <option value="America/New_York">
                        America/New_York
                      </option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Submission Preferences */}

              <div className="aset-section">
                <h3>Project Submission Settings</h3>

                <div className="aset-toggle-row">
                  <div>
                    <strong>Allow Project Resubmissions</strong>
                    <p>
                      Students can submit improved versions
                      after receiving feedback.
                    </p>
                  </div>

                  <input
                    type="checkbox"
                    name="allowResubmission"
                    checked={settings.allowResubmission}
                    onChange={handleChange}
                  />
                </div>

                <div className="aset-toggle-row">
                  <div>
                    <strong>Require GitHub Repository</strong>
                    <p>
                      Students must provide a GitHub repository
                      when submitting projects.
                    </p>
                  </div>

                  <input
                    type="checkbox"
                    name="requireGithub"
                    checked={settings.requireGithub}
                    onChange={handleChange}
                  />
                </div>

                <div className="aset-toggle-row">
                  <div>
                    <strong>Require Live Project URL</strong>
                    <p>
                      Students must provide a deployed project link.
                    </p>
                  </div>

                  <input
                    type="checkbox"
                    name="requireLiveUrl"
                    checked={settings.requireLiveUrl}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* Notification Preferences */}

              <div className="aset-section">
                <h3>Notification Preferences</h3>

                <div className="aset-toggle-row">
                  <div>
                    <strong>Project Submission Alerts</strong>
                    <p>
                      Receive notifications for new student submissions.
                    </p>
                  </div>

                  <input
                    type="checkbox"
                    name="submissionAlerts"
                    checked={settings.submissionAlerts}
                    onChange={handleChange}
                  />
                </div>

                <div className="aset-toggle-row">
                  <div>
                    <strong>Review Completion Alerts</strong>
                    <p>
                      Receive notifications when reviews are published.
                    </p>
                  </div>

                  <input
                    type="checkbox"
                    name="reviewAlerts"
                    checked={settings.reviewAlerts}
                    onChange={handleChange}
                  />
                </div>

                <div className="aset-toggle-row">
                  <div>
                    <strong>Student Activity Alerts</strong>
                    <p>
                      Receive notifications about student activities.
                    </p>
                  </div>

                  <input
                    type="checkbox"
                    name="studentActivityAlerts"
                    checked={settings.studentActivityAlerts}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* Actions */}

              <div className="aset-actions">
                <button
                  type="button"
                  className="aset-discard"
                  onClick={discardChanges}
                >
                  Discard Changes
                </button>

                <button
                  type="submit"
                  className="aset-save"
                >
                  Save Settings ↗
                </button>
              </div>

            </form>
          </div>
        </div>
      </section>
    </AdminLayout>
  );
}

export default AdminSettings;
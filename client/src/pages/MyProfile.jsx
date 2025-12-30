import { useState, useEffect } from "react";
import axios from "axios";
import "./MyProfile.css";

export default function MyProfile() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    defaultReminderTime: "08:00",
    defaultReminderType: "in-app",
    defaultHabitFrequency: "daily",
    theme: "light"
  });

  const [message, setMessage] = useState({ text: "", type: "" });

  useEffect(() => {
    axios.get("http://localhost:3000/users/me")
      .then(res => setUser(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleChange = (e) => {
    setUser({...user, [e.target.name]: e.target.value});
  };

  const handleSave = async () => {
    try {
      const res = await axios.put("http://localhost:3000/users/me", user);

      // Update local state with server response (optional but recommended)
      setUser(res.data);

      // Persist updated name
      localStorage.setItem("userName", user.name);

      // Notify other components (Dashboard + Sidebar)
      window.dispatchEvent(new Event("userNameUpdated"));

      setMessage({ text: "Profile updated successfully!", type: "success" });
      setTimeout(() => setMessage({ text: "", type: "" }), 3000);
    } catch (err) {
      console.error("PROFILE UPDATE ERROR:", err?.response?.status, err?.response?.data);
      setMessage({ text: "Failed to update profile.", type: "error" });
    }
  };

  return (
    <div className="profile-container">
      <header className="profile-header">
        <h1>My Profile</h1>
        <p>Manage your account settings and habit preferences</p>
      </header>

      <div className="profile-sections">
        {/* Account Info Section */}
        <section className="profile-section">
          <div className="section-title">
            <h3>Account Information</h3>
          </div>
          <div className="input-group">
            <div className="field">
              <label>Full Name</label>
              <input type="text" name="name" value={user.name} onChange={handleChange} placeholder="John Doe" />
            </div>
            <div className="field">
              <label>Email Address</label>
              <input type="email" name="email" value={user.email} onChange={handleChange} placeholder="john@example.com" />
            </div>
          </div>
        </section>

        {/* Preferences Section */}
        <section className="profile-section">
          <div className="section-title">
            <h3>Habit Preferences</h3>
          </div>
          <div className="input-grid">
            <div className="field">
              <label>Default Reminder Time</label>
              <input type="time" name="defaultReminderTime" value={user.defaultReminderTime} onChange={handleChange} />
            </div>
            <div className="field">
              <label>Reminder Type</label>
              <select name="defaultReminderType" value={user.defaultReminderType} onChange={handleChange}>
                <option value="in-app">In-App Notification</option>
                <option value="email">Email Notification</option>
              </select>
            </div>
            <div className="field">
              <label>Typical Frequency</label>
              <select name="defaultHabitFrequency" value={user.defaultHabitFrequency} onChange={handleChange}>
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="custom">Custom</option>
              </select>
            </div>
            <div className="field">
              <label>App Theme</label>
              <select name="theme" value={user.theme} onChange={handleChange}>
                <option value="light">Light Mode</option>
                <option value="dark">Dark Mode</option>
              </select>
            </div>
          </div>
        </section>

        <div className="profile-footer">
          <button className="save-btn" onClick={handleSave}>Save Changes</button>
          {message.text && (
            <span className={`status-msg ${message.type}`}>
              {message.type === "success" ? "✓ " : "✕ "} {message.text}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
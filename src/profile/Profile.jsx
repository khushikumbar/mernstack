import React from "react";
import "./Profile.css";

function Profile() {
  return (
    <div className="profile-container">
      <div className="profile-card">
        <img
          src="https://i.pravatar.cc/150"
          alt="profile"
          className="profile-image"
        />

        <h2>John Doe</h2>
        <p className="email">john@example.com</p>

        <div className="profile-info">
          <p><strong>Joined:</strong> Jan 2026</p>
          <p><strong>Habits Completed:</strong> 120</p>
          <p><strong>Current Streak:</strong> 15 days 🔥</p>
        </div>

        <button className="edit-btn">Edit Profile</button>
      </div>
    </div>
  );
}

export default Profile;
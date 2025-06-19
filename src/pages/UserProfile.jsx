import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './pages.css';

const UserProfile = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Add your logout logic here
    navigate('/');
  };

  return (
    <div className="profile-layout">
      {/* Sidebar */}
      <aside className="profile-sidebar">
        <div className="user-name">ULVIN OMAROV</div>

        <nav className="sidebar-menu">
          <Link to="/events" className="sidebar-link active">
            <span>🎫</span> Events
          </Link>
          <Link to="/profile" className="sidebar-link">
            <span>👤</span> Profile
          </Link>
          <Link to="/settings" className="sidebar-link">
            <span>⚙️</span> Settings
          </Link>
          <Link to="/billing" className="sidebar-link">
            <span>💳</span> Billing
          </Link>
        </nav>

        <div className="sidebar-footer">
          <button className="logout-btn" onClick={handleLogout}>
            Log Out <span className="logout-icon">↩</span>
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="profile-content">
        <h2>My Profile</h2>
        <form className="profile-form">
          <label>
            Full Name
            <input type="text" placeholder="Ulvin Omarov" />
          </label>
          <label>
            Email
            <input type="email" placeholder="ulvin@example.com" />
          </label>
          <label>
            Phone Number
            <input type="tel" placeholder="+123456789" />
          </label>
          <label>
            Bio
            <textarea placeholder="Short bio..."></textarea>
          </label>

          <button type="submit" className="submit-btn">Save Changes</button>
        </form>
      </main>
    </div>
  );
};

export default UserProfile;

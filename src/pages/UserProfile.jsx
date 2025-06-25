import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import './pages.css';

const UserProfile = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);
  const [activeSection, setActiveSection] = useState('profile');
 useEffect(() => {
    const fetchProfile = async () => {
      const {
        data: { session },
        error: sessionError
      } = await supabase.auth.getSession();

      if (!session || sessionError) {
        navigate('/login');
        return;
      }

      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', session.user.id)
        .single();

      if (error) {
        console.error('Error fetching profile:', error.message);
      } else {
        setUserData(data);
      }
    };

    fetchProfile();
  }, [navigate]);

  if (!userData) return <p>Loading profile...</p>;
  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    navigate('/');
  };

  // Get current path to determine active link
  const { pathname } = window.location;

  return (
    <div style={{ width: '100%', height: '100%', textAlign: 'center' }} className="profile-layout">
      {/* Sidebar */}
      <aside className="profile-sidebar">
        <div className="user-name">{userData.full_name}</div>
        <nav className="sidebar-menu">
          <div
            className={`sidebar-link${activeSection === "profile" ? " active" : ""}`}
            onClick={() => setActiveSection("profile")}
          >
            <span>👤</span> Profile
          </div>
          <div
            className={`sidebar-link${activeSection === "events" ? " active" : ""}`}
            onClick={() => setActiveSection("events")}
          >
            <span>🎫</span> Events
          </div>
          <div
            className={`sidebar-link${activeSection === "settings" ? " active" : ""}`}
            onClick={() => setActiveSection("settings")}
          >
            <span>⚙️</span> Settings
          </div>
          <div
            className={`sidebar-link${activeSection === "billing" ? " active" : ""}`}
            onClick={() => setActiveSection("billing")}
          >
            <span>💳</span> Billing
          </div>
        </nav>
        <div className="sidebar-footer">
          <button className="logout-btn" onClick={handleLogout}>
            Log Out <span className="logout-icon">↩</span>
          </button>
        </div>
      </aside>

      <main className="profile-content">
        {activeSection === "profile" && (
          <>
            <h2>My Profile</h2>
            <form
              className="profile-form"
              onSubmit={async (e) => {
                e.preventDefault();
                const form = e.target;
                const full_name = form.full_name.value;
                const email = form.email.value;
                const phone = form.phone.value;
                const newPassword = form.new_password.value;

                // Update user profile in 'users' table
                const { error: updateError } = await supabase
                  .from('users')
                  .update({ full_name, email, phone })
                  .eq('id', userData.id);

                if (updateError) {
                  alert('Error updating profile: ' + updateError.message);
                  return;
                }

                if (newPassword) {
                  const { error: pwError } = await supabase.auth.updateUser({
                    password: newPassword,
                  });
                  if (pwError) {
                    alert('Error updating password: ' + pwError.message);
                    return;
                  }
                }

                alert('Profile updated successfully!');
              }}
            >
              <label>
                Full Name
                <input
                  type="text"
                  name="full_name"
                  defaultValue={userData.full_name}
                />
              </label>
              <label>
                Email
                <input
                  type="email"
                  name="email"
                  defaultValue={userData.email}
                />
              </label>
              <label>
                Phone Number
                <input
                  type="tel"
                  name="phone"
                  defaultValue={userData.phone}
                />
              </label>
              <label>
                Change Password
                <input
                  type="password"
                  name="new_password"
                  placeholder="New Password"
                />
              </label>
              <button type="submit" className="submit-btn">
                Save Changes
              </button>
            </form>
          </>
        )}

        {activeSection === "events" && (
          <>
            <h2>My Events</h2>
            <p>Here you can manage all your registered or hosted events.</p>
            {/* Add your events UI here */}
          </>
        )}

        {activeSection === "settings" && (
          <>
            <h2>My Settings</h2>
            <p>Customize your account preferences here.</p>
            {/* Add your settings UI here */}
          </>
        )}

        {activeSection === "billing" && (
          <>
            <h2>My Billing</h2>
            <p>Manage your subscription and payment methods here.</p>
            {/* Add your billing UI
                e.preventDefault();
                const form = e.target;
                const full_name = form.full_name.value;
                const email = form.email.value;
                const phone = form.phone.value;
                const newPassword = form.new_password.value;

                // Update user profile in 'users' table
                const { error: updateError } = await supabase
                  .from('users')
                  .update({ full_name, email, phone })
                  .eq('id', userData.id);

                if (updateError) {
                  alert('Error updating profile: ' + updateError.message);
                  return;
                }


                if (newPassword) {
                  const { error: pwError } = await supabase.auth.updateUser({
                    password: newPassword,
                  });
                  if (pwError) {
                    alert('Error updating password: ' + pwError.message);
                    return;
                  }
                }

                alert('Profile updated successfully!');
              }}
            >
              <label>
                Full Name
                <input
                  type="text"
                  name="full_name"
                  defaultValue={userData.full_name}
                />
              </label>
              <label>
                Email
                <input
                  type="email"
                  name="email"
                  defaultValue={userData.email}
                />
              </label>
              <label>
                Phone Number
                <input
                  type="tel"
                  name="phone"
                  defaultValue={userData.phone}
                />
              </label>
              <label>
                Change Password
                <input
                  type="password"
                  name="new_password"
                  placeholder="New Password"
                />
              </label>
              <button type="submit" className="submit-btn">
                Save Changes
              </button>
            </form>
          </>
        )}

        {pathname === "/events" && (
          <>
            <h2>My Events</h2>
            <p>Here you can manage all your registered or hosted events.</p>
            {/* Add your events UI here */}
          </>
        )}

        {pathname === "/settings" && (
          <>
            <h2>My Settings</h2>
            <p>Customize your account preferences here.</p>
            {/* Add your settings UI here */}
          </>
        )}

        {pathname === "/billing" && (
          <>
            <h2>My Billing</h2>
            <p>Manage your subscription and payment methods here.</p>
            {/* Add your billing UI here */}
    </>
  )}

  {pathname === "/settings" && (
    <>
      <h2>My Settings</h2>
      <p>Customize your account preferences here.</p>
      {/* Add your settings UI here */}
    </>
  )}

  {pathname === "/billing" && (
    <>
      <h2>My Billing</h2>
      <p>Manage your subscription and payment methods here.</p>
      {/* Add your billing UI here */}
    </>
  )}
</main>

    </div>
  );
};

export default UserProfile;

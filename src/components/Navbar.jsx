// src/components/Navbar.jsx
import React, { useEffect, useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import './components.css';

export default function Navbar() {
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  // Fetch user and listen for auth state changes
  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
    };
    getUser();

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null);
    });

    return () => listener?.subscription.unsubscribe();
  }, []);

  // Close dropdown if clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    navigate('/');
  };

  return (
    <header className="header">
      <nav className="navbar-boxed">
        <div className="nav-logo">
          <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
            EVENT<span>FIND</span>
          </Link>
        </div>

        <ul className="nav-menu">
          <li><Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>Home</Link></li>
          <li><a href="#events">Events</a></li>
          <li><a href="#about">About</a></li>
        </ul>

        {!user ? (
          <Link to="/login">
            <button className="nav-register">Login</button>
          </Link>
        ) : (
          <div className="nav-profile" ref={dropdownRef}>
            <button
              className="profile-button"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {user.email?.charAt(0).toUpperCase()}
            </button>
            {menuOpen && (
              <div className="profile-dropdown">
                <Link to="/settings" className="dropdown-item">Settings</Link>
                <button onClick={handleLogout} className="dropdown-item">Logout</button>
              </div>
            )}
          </div>
        )}
      </nav>
    </header>
  );
}

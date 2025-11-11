import React, { useEffect, useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import './components.css';

export default function Navbar() {
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [userFullName, setUserFullName] = useState('');
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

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

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const fetchFullName = async () => {
      if (user) {
        const { data } = await supabase
          .from('users')
          .select('full_name')
          .eq('id', user.id)
          .single();
        if (data?.full_name) setUserFullName(data.full_name);
      } else {
        setUserFullName('');
      }
    };
    fetchFullName();
  }, [user]);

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
              {(userFullName?.charAt(0) || 'U').toUpperCase()}
            </button>
            {menuOpen && (
              <div className="profile-dropdown">
                <button
                  className="dropdown-item"
                  onClick={async () => {
                    // Fetch user role from Supabase
                    const { data, error } = await supabase
                      .from('users')
                      .select('role')
                      .eq('id', user.id)
                      .single();
                    if (data?.role === 'admin') {
                      navigate('/admin');
                    } else {
                      navigate('/profile');
                    }
                    setMenuOpen(false);
                  }}
                >
                  Profile
                </button>
                <button onClick={handleLogout} className="dropdown-item">Logout</button>
              </div>
            )}
          </div>
        )}
      </nav>
    </header>
  );
}

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import './pages.css';

const AuthPage = () => {
  const navigate = useNavigate();

  const [isRegistering, setIsRegistering] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [authMessage, setAuthMessage] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const toggleForm = () => {
    setIsRegistering(!isRegistering);
    setEmail('');
    setLoginPassword('');
    setRegisterPassword('');
    setConfirmPassword('');
    setAuthMessage('');
    setPasswordError('');
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (registerPassword !== confirmPassword) {
      setPasswordError('Passwords do not match');
      return;
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password: registerPassword,
    });

    if (error) {
      setAuthMessage(error.message);
    } else {
      setAuthMessage('✅ Registration successful! Please check your email to confirm your account.');
      navigate('/');
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password: loginPassword,
    });

    if (error) {
      setAuthMessage(error.message);
    } else {
      setAuthMessage('✅ Login successful! Redirecting...');
      navigate('/');
    }
  };

  // Auto-redirect if already logged in
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        navigate('/');
      }
    });
  }, [navigate]);

  return (
    <div className={`auth-container ${isRegistering ? 'register-mode' : ''}`}>
      <div className="auth-box">
        <div className="form-container">

          {/* Login Form */}
          {!isRegistering && (
            <form className="form login-form" onSubmit={handleLogin}>
              <h2>Welcome Back</h2>
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <div className="password-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="show-btn"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              <button type="submit" className="submit-btn">Login</button>
              {authMessage && <p className="error-msg">{authMessage}</p>}
              <p>
                Don’t have an account?{' '}
                <span className="toggle-link" onClick={toggleForm}>Register</span>
              </p>
            </form>
          )}

          {/* Register Form */}
          {isRegistering && (
            <form className="form register-form" onSubmit={handleRegister}>
              <h2>Create Account</h2>
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <div className="password-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Password"
                  value={registerPassword}
                  onChange={(e) => setRegisterPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="show-btn"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              <input
                type="password"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
              {passwordError && <p className="error-msg">{passwordError}</p>}
              {authMessage && <p className="error-msg">{authMessage}</p>}
              <label className="checkbox">
                <input type="checkbox" required /> I accept Terms and Privacy Policy
              </label>
              <button type="submit" className="submit-btn">Register</button>
              <p>
                Already have an account?{' '}
                <span className="toggle-link" onClick={toggleForm}>Login</span>
              </p>
            </form>
          )}

        </div>
      </div>
    </div>
  );
};

export default AuthPage;

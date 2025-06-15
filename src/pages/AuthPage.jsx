import React, { useState } from 'react';
import './pages.css';

const AuthPage = () => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [registerPassword, setRegisterPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const toggleForm = () => {
    setIsRegistering(!isRegistering);
    setPasswordError('');
    setRegisterPassword('');
    setConfirmPassword('');
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (registerPassword !== confirmPassword) {
      setPasswordError('Passwords do not match');
      return;
    }

    setPasswordError('');
    console.log('Registered successfully');
  };

  const handleLogin = (e) => {
    e.preventDefault();
    // Handle login logic
    console.log('Login submitted');
  };

  return (
    <div className={`auth-container ${isRegistering ? 'register-mode' : ''}`}>
      <div className="auth-box">
        <div className="auth-image" />
        
        <div className="form-container">
          {/* Login Form */}
          {!isRegistering && (
            <form className="form login-form" onSubmit={handleLogin}>
              <h2>Welcome Back</h2>
              <p>Login to your account</p>
              <input type="email" placeholder="Email" required />
              <div className="password-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Password"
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
              <p>
                Don't have an account?{' '}
                <span onClick={toggleForm} className="toggle-link">Register</span>
              </p>
            </form>
          )}

          {/* Register Form */}
          {isRegistering && (
            <form className="form register-form" onSubmit={handleRegister}>
              <h2>Create Account</h2>
              <p>Sign up to get started</p>
              <input type="text" placeholder="Full Name" required />
              <input type="email" placeholder="Email" required />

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

              {passwordError && (
                <p style={{ color: 'red', fontSize: '12px' }}>{passwordError}</p>
              )}

              <label className="checkbox">
                <input type="checkbox" required />
                I accept Terms and Privacy Policy
              </label>

              <button type="submit" className="submit-btn">Register</button>
              <p>
                Already have an account?{' '}
                <span onClick={toggleForm} className="toggle-link">Login</span>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthPage;

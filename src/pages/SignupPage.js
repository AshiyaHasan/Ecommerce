import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { UserContext } from '../context/UserContext';
import userService from '../services/userService';
import './LoginPage.css';

export default function SignupPage() {
  const { setUser } = useContext(UserContext);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});

  const navigate = useNavigate();

  const validate = () => {
    const errs = {};
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!username || username.length < 3) {
      errs.username = 'Username must be at least 3 characters';
    }
    if (!email || !emailRe.test(email)) {
      errs.email = 'Enter a valid email';
    }
    if (!password || password.length < 6) {
      errs.password = 'Password must be at least 6 characters';
    }
    if (!confirmPassword) {
      errs.confirmPassword = 'Please confirm your password';
    }
    if (password && confirmPassword && password !== confirmPassword) {
      errs.confirmPassword = 'Passwords do not match';
    }
    
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const submit = async e => {
    e.preventDefault();
    setError(null);
    if (!validate()) return;
    
    setLoading(true);
    // Simulate signup - in real app, would call a signup service
    const u = {
      id: Math.random(),
      username,
      email,
      name: username
    };
    setUser(u);
    setLoading(false);
    navigate('/products');
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>Ecommerce App</h1>
          <p>Create your account</p>
        </div>

        {error && (
          <div className="error-alert">
            <span>⚠️</span>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={submit} className="login-form">
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              placeholder="Choose a username"
              value={username}
              onChange={e => setUsername(e.target.value)}
              onBlur={validate}
              aria-invalid={!!fieldErrors.username}
            />
            {fieldErrors.username && (
              <div className="error-message">
                <span>✕</span>
                {fieldErrors.username}
              </div>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              onBlur={validate}
              aria-invalid={!!fieldErrors.email}
            />
            {fieldErrors.email && (
              <div className="error-message">
                <span>✕</span>
                {fieldErrors.email}
              </div>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Create a password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              onBlur={validate}
              aria-invalid={!!fieldErrors.password}
            />
            {fieldErrors.password && (
              <div className="error-message">
                <span>✕</span>
                {fieldErrors.password}
              </div>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              id="confirmPassword"
              type="password"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={e => setConfirmPassword(e.target.value)}
              onBlur={validate}
              aria-invalid={!!fieldErrors.confirmPassword}
            />
            {fieldErrors.confirmPassword && (
              <div className="error-message">
                <span>✕</span>
                {fieldErrors.confirmPassword}
              </div>
            )}
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="submit-button"
          >
            {loading ? 'Creating account...' : 'Sign up'}
          </button>
        </form>

        <div className="signup-link">
          Already have an account? <Link to="/login">Sign in</Link>
        </div>
      </div>
    </div>
  );
}

import React, { useState, useContext, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { UserContext } from '../context/UserContext';
import userService from '../services/userService';
import './LoginPage.css';

export default function LoginPage() {
  const { setUser } = useContext(UserContext);
  const [email, setEmail] = useState('john@test.com');
  const [password, setPassword] = useState('123456');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});

  const prevEmailRef = useRef(email);

  useEffect(() => {
    // If password is empty or was previously equal to previous email, keep it in sync with email.
    if (!password || prevEmailRef.current === password) {
      setPassword(email);
    }
    prevEmailRef.current = email;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [email]);

  const navigate = useNavigate();

  const validate = () => {
    const errs = {};
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRe.test(email)) errs.email = 'Enter a valid email';
    if (!password) errs.password = 'Enter your password';
    else if (password.length < 4) errs.password = 'Password must be at least 4 characters';
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const submit = async e => {
    e.preventDefault();
    setError(null);
    if (!validate()) return;
    setLoading(true);
    const u = await userService.login(email, password);
    setLoading(false);
    if (!u) return setError('Invalid credentials');
    setUser(u);
    navigate('/products');
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>Ecommerce App</h1>
          <p>Sign in to your account</p>
        </div>

        {error && (
          <div className="error-alert">
            <span>⚠️</span>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={submit} className="login-form">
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
            <div className="password-header">
              <label htmlFor="password">Password</label>
              <Link to="/forgot-password" className="forgot-link">Forgot?</Link>
            </div>
            <div className="password-input-wrapper">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                onBlur={validate}
                aria-invalid={!!fieldErrors.password}
              />
              <button
                type="button"
                className="show-password-btn"
                onClick={() => setShowPassword(!showPassword)}
                title={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>
            {fieldErrors.password && (
              <div className="error-message">
                <span>✕</span>
                {fieldErrors.password}
              </div>
            )}
          </div>

          <div className="checkbox-group">
            <input
              id="remember"
              type="checkbox"
              checked={rememberMe}
              onChange={e => setRememberMe(e.target.checked)}
            />
            <label htmlFor="remember">Remember me on this device</label>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="submit-button"
          >
            {loading ? (
              <>
                <span className="spinner">⏳</span>
                Signing in...
              </>
            ) : (
              '✓ Sign in'
            )}
          </button>
        </form>

        <div className="signup-link">
          Don't have an account? <Link to="/signup">Sign up</Link>
        </div>
      </div>
    </div>
  );
}

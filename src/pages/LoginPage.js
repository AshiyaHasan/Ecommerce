import React, { useState, useContext, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../context/UserContext';
import userService from '../services/userService';

export default function LoginPage() {
  const { setUser } = useContext(UserContext);
  const [email, setEmail] = useState('john@test.com');
  const [password, setPassword] = useState('123456');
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
    navigate('/');
  };

  return (
    <div style={{ maxWidth: 420, margin: '6vh auto', padding: 20, border: '1px solid #ddd' }}>
      <h2>Sign in</h2>
      <form onSubmit={submit}>
        <div style={{ marginBottom: 8 }}>
          <label>Email</label>
          <input
            style={{ width: '100%' }}
            value={email}
            onChange={e => setEmail(e.target.value)}
            onBlur={validate}
            aria-invalid={!!fieldErrors.email}
          />
          {fieldErrors.email && <div style={{ color: 'red', fontSize: 13 }}>{fieldErrors.email}</div>}
        </div>
        <div style={{ marginBottom: 8 }}>
          <label>Password</label>
          <input
            type="password"
            style={{ width: '100%' }}
            value={password}
            onChange={e => setPassword(e.target.value)}
            onBlur={validate}
            aria-invalid={!!fieldErrors.password}
          />
          {fieldErrors.password && <div style={{ color: 'red', fontSize: 13 }}>{fieldErrors.password}</div>}
        </div>
        <div>
          <button type="submit" disabled={loading}>{loading ? 'Signing in...' : 'Sign in'}</button>
        </div>
        {error && <div style={{ color: 'red', marginTop: 8 }}>{error}</div>}
      </form>
      <p style={{ marginTop: 12 }}>
        Demo credentials: <strong>john@test.com</strong> / <strong>123456</strong>
      </p>
    </div>
  );
}

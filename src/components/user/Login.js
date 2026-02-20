import React, { useContext, useState } from 'react';
import { UserContext } from '../../context/UserContext';
import userService from '../../services/userService';

export default function Login() {
  const { setUser } = useContext(UserContext);
  const [email, setEmail] = useState('alice@example.com');
  const [loading, setLoading] = useState(false);

  const handleLogin = async e => {
    e.preventDefault();
    setLoading(true);
    const u = await userService.login(email);
    setUser(u);
    setLoading(false);
  };

  return (
    <form onSubmit={handleLogin} style={{ marginBottom: 12 }}>
      <input value={email} onChange={e => setEmail(e.target.value)} />
      <button type="submit" disabled={loading}>{loading ? '...' : 'Login'}</button>
    </form>
  );
}

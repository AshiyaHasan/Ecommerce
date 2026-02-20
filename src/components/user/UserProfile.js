import React, { useContext } from 'react';
import { UserContext } from '../../context/UserContext';
import './UserProfile.css';

export default function UserProfile() {
  const { user } = useContext(UserContext);
  if (!user) return null;
  return (
    <div className="user-profile">
      <div className="user-avatar">{user.name?.charAt(0).toUpperCase() || '👤'}</div>
      <div className="user-info">
        <div className="user-name">{user.name}</div>
        <div className="user-email">{user.email}</div>
      </div>
    </div>
  );
}

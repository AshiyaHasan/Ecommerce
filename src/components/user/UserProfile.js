import React, { useContext } from 'react';
import { UserContext } from '../../context/UserContext';

export default function UserProfile() {
  const { user } = useContext(UserContext);
  if (!user) return <div>No user logged in</div>;
  return (
    <div>
      <div>Name: {user.name}</div>
      <div>Email: {user.email}</div>
    </div>
  );
}

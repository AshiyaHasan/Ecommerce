import React, { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import './Sidebar.css';

export default function Sidebar({ user, onLogout }) {
  const { cart } = useContext(CartContext);
  const cartCount = cart ? cart.reduce((s, i) => s + (i.qty || 1), 0) : 0;

  const menuItems = [
    { path: '/products', label: 'Products', icon: '🛍️' },
    { path: '/cart', label: 'Cart', icon: '🛒', count: cartCount },
    { path: '/checkout', label: 'Checkout', icon: '💳' },
    { path: '/orders', label: 'Orders', icon: '📦' },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">🎯</div>
        <div className="logo-text">Shop</div>
      </div>

      <nav className="sidebar-nav">
        {user && (
          <>
            {menuItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
                {item.count > 0 && <span className="nav-badge">{item.count}</span>}
              </NavLink>
            ))}
          </>
        )}
      </nav>

      {user && (
        <div className="sidebar-footer">
          <button onClick={onLogout} className="logout-btn">
            <span className="logout-icon">🚪</span>
            <span>Logout</span>
          </button>
        </div>
      )}
    </aside>
  );
}

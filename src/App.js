import React, { useContext } from 'react';
import { UserProvider, UserContext } from './context/UserContext';
import { CartProvider } from './context/CartContext';
import { OrderProvider } from './context/OrderContext';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetails from './components/product/ProductDetails';
import CheckoutPage from './pages/CheckoutPage';
import OrdersPage from './pages/OrdersPage';
import CartPage from './pages/CartPage';
import UserProfile from './components/user/UserProfile';
import LoginPage from './pages/LoginPage';
import { Routes, Route, NavLink, Navigate, useNavigate } from 'react-router-dom';
import { CartContext } from './context/CartContext';
import './App.css';

function RequireAuth({ children }) {
  const { user } = useContext(UserContext);
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

function AppContent() {
  const { user, setUser } = useContext(UserContext);
  const { cart } = useContext(CartContext);
  const navigate = useNavigate();

  const logout = () => {
    setUser(null);
    navigate('/login');
  };

  return (
    <div className="app">
      <header>
        <h1>Ecommerce</h1>
        <nav style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          {user && (
            <>
              <NavLink to="/" end className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Home</NavLink>
              <NavLink to="/products" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Products</NavLink>
              <NavLink to="/cart" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Cart{cart && cart.reduce((s,i)=>s+(i.qty||1),0) ? ` (${cart.reduce((s,i)=>s+(i.qty||1),0)})` : ''}</NavLink>
              <NavLink to="/checkout" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Checkout</NavLink>
              <NavLink to="/orders" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Orders</NavLink>
              <button onClick={logout}>Logout</button>
            </>
          )}
        </nav>
        <div style={{ marginLeft: 'auto' }}>
          {user && <UserProfile />}
        </div>
      </header>
      <main>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/" element={<RequireAuth><HomePage /></RequireAuth>} />
          <Route path="/products" element={<RequireAuth><ProductsPage /></RequireAuth>} />
          <Route path="/products/:id" element={<RequireAuth><ProductDetails /></RequireAuth>} />
          <Route path="/cart" element={<RequireAuth><CartPage /></RequireAuth>} />
          <Route path="/checkout" element={<RequireAuth><CheckoutPage /></RequireAuth>} />
          <Route path="/orders" element={<RequireAuth><OrdersPage /></RequireAuth>} />
          <Route path="*" element={<Navigate to={user ? '/' : '/login'} replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <UserProvider>
      <CartProvider>
        <OrderProvider>
          <AppContent />
        </OrderProvider>
      </CartProvider>
    </UserProvider>
  );
}

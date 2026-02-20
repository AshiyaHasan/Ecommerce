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
import SignupPage from './pages/SignupPage';
import Sidebar from './components/Sidebar';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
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
    <div className={user ? 'app logged-in' : 'app'}>
      {user && <Sidebar user={user} onLogout={logout} />}
      <div className={user ? 'app-content' : ''}>
        <header>
          {user && <UserProfile />}
        </header>
        <main>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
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

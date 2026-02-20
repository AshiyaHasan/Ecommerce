import React, { useContext } from 'react';
import Cart from '../components/order/Cart';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import './CartPage.css';

export default function CartPage() {
  const { cart } = useContext(CartContext);
  const hasItems = cart && cart.length > 0;
  return (
    <div className="cart-page">
      <div className="cart-header">
        <h1>Shopping Cart</h1>
        <p>{hasItems ? `${cart.length} item${cart.length !== 1 ? 's' : ''} in your cart` : 'Your cart is empty'}</p>
      </div>
      <Cart />
    </div>
  );
}

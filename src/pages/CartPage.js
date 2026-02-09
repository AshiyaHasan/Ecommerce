import React, { useContext } from 'react';
import Cart from '../components/order/Cart';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

export default function CartPage() {
  const { cart } = useContext(CartContext);
  const hasItems = cart && cart.length > 0;
  return (
    <div>
      <h2>Your Cart</h2>
      <Cart />
      <div style={{ marginTop: 12 }}>
        {hasItems ? (
          <Link to="/checkout"><button>Proceed to Checkout</button></Link>
        ) : (
          <button disabled>Proceed to Checkout</button>
        )}
      </div>
    </div>
  );
}

import React, { useContext } from 'react';
import { CartContext } from '../../context/CartContext';

export default function Cart() {
  const { cart, clearCart } = useContext(CartContext);
  const total = cart.reduce((s, item) => s + (item.price || 0) * (item.qty || 1), 0);
  return (
    <div className="card">
      <h3>Cart</h3>
      {cart.length === 0 ? (
        <div className="muted">Your cart is empty</div>
      ) : (
        <div>
          <ul>
            {cart.map((c, i) => (
              <li key={i} style={{ marginBottom: 6 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <div>{c.title} {c.qty ? `x${c.qty}` : ''}</div>
                  <div>Rs {(c.price * (c.qty || 1)).toFixed(2)}</div>
                </div>
              </li>
            ))}
          </ul>
          <div style={{ marginTop: 8, fontWeight: 700 }}>Total: Rs {total.toFixed(2)}</div>
        </div>
      )}
      <div style={{ marginTop: 12 }}>
        <button className="btn secondary" onClick={clearCart}>Clear</button>
      </div>
    </div>
  );
}

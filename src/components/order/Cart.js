import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';
import './Cart.css';

export default function Cart() {
  const { cart, clearCart } = useContext(CartContext);
  const [removedItems, setRemovedItems] = useState([]);
  
  const total = cart.reduce((s, item) => s + (item.price || 0) * (item.qty || 1), 0);
  const activeItems = cart.filter((_, i) => !removedItems.includes(i));
  const activeTotal = activeItems.reduce((s, item) => s + (item.price || 0) * (item.qty || 1), 0);

  const handleRemoveItem = (index) => {
    setRemovedItems([...removedItems, index]);
  };

  const handleRestoreItem = (index) => {
    setRemovedItems(removedItems.filter(i => i !== index));
  };

  if (cart.length === 0) {
    return (
      <div className="empty-cart">
        <div className="empty-icon">🛒</div>
        <p className="empty-text">Your cart is empty</p>
        <p className="empty-subtext">Start shopping to add items to your cart</p>
        <Link to="/products" className="continue-shopping-btn">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <div className="cart-items">
        <div className="cart-items-header">
          <h3>Order Summary</h3>
          <p className="items-count">{activeItems.length} item{activeItems.length !== 1 ? 's' : ''}</p>
        </div>

        {cart.map((item, i) => (
          <div 
            key={i} 
            className={`cart-item ${removedItems.includes(i) ? 'removed' : ''}`}
          >
            <div className="item-icon">{item.image || '📦'}</div>
            <div className="item-details">
              <h4 className="item-title">{item.title}</h4>
              <p className="item-quantity">Qty: <strong>{item.qty || 1}</strong></p>
              <p className="item-unit-price">Rs {item.price} each</p>
            </div>
            <div className="item-price">
              <div className="item-total">Rs {(item.price * (item.qty || 1)).toFixed(2)}</div>
            </div>
            <div className="item-actions">
              {!removedItems.includes(i) ? (
                <button 
                  onClick={() => handleRemoveItem(i)}
                  className="remove-btn"
                  title="Remove from cart"
                >
                  ✕
                </button>
              ) : (
                <button 
                  onClick={() => handleRestoreItem(i)}
                  className="restore-btn"
                  title="Restore to cart"
                >
                  ↺
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <div className="summary-header">Order Total</div>
        
        <div className="summary-content">
          <div className="summary-row">
            <span>Subtotal ({activeItems.length} items)</span>
            <span>Rs {activeTotal.toFixed(2)}</span>
          </div>
          
          <div className="promo-section">
            <input 
              type="text" 
              placeholder="Promo code" 
              className="promo-input"
            />
            <button className="promo-btn">Apply</button>
          </div>

          <div className="summary-row">
            <span>Shipping</span>
            <span className="shipping-free">Free</span>
          </div>

          <div className="summary-row">
            <span>Tax</span>
            <span>Rs 0</span>
          </div>

          <div className="summary-divider"></div>

          <div className="summary-row total-row">
            <span>Total</span>
            <span>Rs {activeTotal.toFixed(2)}</span>
          </div>

          <div className="savings-info">
            💰 Free shipping on orders over Rs 500
          </div>
        </div>

        <Link 
          to="/checkout" 
          className={`checkout-btn ${activeItems.length === 0 ? 'disabled' : ''}`}
          onClick={(e) => activeItems.length === 0 && e.preventDefault()}
        >
          Proceed to Checkout
        </Link>

        <button onClick={clearCart} className="clear-btn">
          Clear Cart
        </button>
      </div>
    </div>
  );
}

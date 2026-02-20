import React, { useContext, useState } from 'react';
import { CartContext } from '../../context/CartContext';
import paymentService from '../../services/paymentService';
import orderService from '../../services/orderService';
import { OrderContext } from '../../context/OrderContext';
import savedCards from '../../data/cardDetails';
import { useNavigate } from 'react-router-dom';
import './Checkout.css';

function mask(cardNumber = '') {
  const s = String(cardNumber);
  return '**** **** **** ' + s.slice(-4);
}

export default function Checkout() {
  const { cart, clearCart } = useContext(CartContext);
  const { pushOrder } = useContext(OrderContext);
  const [processing, setProcessing] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const navigate = useNavigate();

  const amount = cart.reduce((s, i) => s + (i.price || 0) * (i.qty || 1), 0);

  const handleCheckout = async () => {
    if (cart.length === 0) return;
    setProcessing(true);
    const order = await orderService.create({ items: cart, userId: 1 });
    const card = savedCards[selectedIdx];
    const paymentPayload = { orderId: order.id, amount, cardLast4: card?.cardNumber?.slice(-4), expiry: card?.expiry };
    const paymentResult = await paymentService.process(paymentPayload);
    const fullOrder = { ...order, amount, payment: paymentResult, createdAt: new Date().toISOString() };
    pushOrder(fullOrder);
    clearCart();
    setProcessing(false);
    navigate('/orders');
  };

  if (cart.length === 0) {
    return (
      <div className="empty-checkout">
        <div className="empty-icon">📋</div>
        <p className="empty-text">Your cart is empty</p>
        <p className="empty-subtext">Add items to your cart to proceed with checkout</p>
      </div>
    );
  }

  return (
    <div className="checkout-container">
      <div className="checkout-items">
        <div className="items-header">
          <h3>Order Summary</h3>
          <span className="items-badge">{cart.length} item{cart.length !== 1 ? 's' : ''}</span>
        </div>

        <div className="checkout-items-list">
          {cart.map((item, i) => (
            <div key={i} className="checkout-item">
              <div className="checkout-item-icon">{item.image || '📦'}</div>
              <div className="checkout-item-details">
                <h4>{item.title}</h4>
                <p className="checkout-qty">Quantity: <strong>{item.qty || 1}</strong></p>
              </div>
              <div className="checkout-item-price">
                Rs {(item.price * (item.qty || 1)).toFixed(2)}
              </div>
            </div>
          ))}
        </div>

        <div className="checkout-subtotal">
          <span>Subtotal</span>
          <span>Rs {amount.toFixed(2)}</span>
        </div>
      </div>

      <div className="checkout-payment">
        <div className="payment-header">
          <h3>💳 Payment Method</h3>
          <div className="security-badge">🔒 Secure</div>
        </div>

        <div className="payment-section">
          <label className="payment-label">Select a Card</label>
          <div className="cards-list">
            {savedCards.map((card, idx) => (
              <label key={idx} className={`card-option ${selectedIdx === idx ? 'selected' : ''}`}>
                <input 
                  type="radio" 
                  name="card" 
                  checked={selectedIdx === idx} 
                  onChange={() => setSelectedIdx(idx)}
                  className="card-radio"
                />
                <div className="card-content">
                  <div className="card-number">{mask(card.cardNumber)}</div>
                  <div className="card-expiry">Expires {card.expiry}</div>
                </div>
                {selectedIdx === idx && <div className="card-checkmark">✓</div>}
              </label>
            ))}
          </div>
        </div>

        <div className="order-total">
          <div className="total-row">
            <span>Subtotal</span>
            <span>Rs {amount.toFixed(2)}</span>
          </div>
          <div className="total-row">
            <span>Shipping</span>
            <span className="free-text">Free</span>
          </div>
          <div className="total-row">
            <span>Tax</span>
            <span>Rs 0</span>
          </div>
          <div className="total-divider"></div>
          <div className="total-row final-total">
            <span>Total Amount</span>
            <span>Rs {amount.toFixed(2)}</span>
          </div>
        </div>

        <button 
          onClick={handleCheckout} 
          disabled={processing}
          className={`pay-btn ${processing ? 'processing' : ''}`}
        >
          {processing ? '⏳ Processing Payment...' : `✓ Pay Rs ${amount.toFixed(2)}`}
        </button>

        <div className="payment-info">
          <p>✓ PCI DSS Compliant</p>
          <p>✓ 256-bit SSL Encryption</p>
          <p>✓ Money-back Guarantee</p>
        </div>
      </div>
    </div>
  );
}

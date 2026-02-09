import React, { useContext, useState } from 'react';
import { CartContext } from '../../context/CartContext';
import paymentService from '../../services/paymentService';
import orderService from '../../services/orderService';
import { OrderContext } from '../../context/OrderContext';
import savedCards from '../../data/cardDetails';
import { useNavigate } from 'react-router-dom';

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

  return (
    <div>
      <h3>Checkout</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20 }}>
        <div>
          <h4>Order summary</h4>
          {cart.length === 0 ? <div className="muted">Your cart is empty</div> : (
            <ul>
              {cart.map((c, i) => (
                <li key={i}>{c.title} {c.qty ? `x${c.qty}` : ''} — Rs {(c.price * (c.qty||1)).toFixed(2)}</li>
              ))}
            </ul>
          )}
          <div style={{ marginTop: 8, fontWeight: 700 }}>Total: Rs {amount.toFixed(2)}</div>
        </div>

        <aside className="card">
          <h4>Payment</h4>
          <div className="muted">Select a saved card</div>
          <div style={{ marginTop: 8 }}>
            {savedCards.map((c, idx) => (
              <label key={idx} style={{ display: 'block', marginBottom: 10 }}>
                <input type="radio" name="card" checked={selectedIdx === idx} onChange={() => setSelectedIdx(idx)} />
                <span style={{ marginLeft: 8, display: 'inline-block' }}>
                  <div style={{ fontWeight: 700 }}>{mask(c.cardNumber)}</div>
                  <div className="muted">Expiry {c.expiry}</div>
                </span>
              </label>
            ))}
          </div>
          <div style={{ marginTop: 12 }}>
            <button onClick={handleCheckout} disabled={processing || cart.length === 0}>{processing ? 'Processing...' : `Pay Rs ${amount.toFixed(2)}`}</button>
          </div>
        </aside>
      </div>
    </div>
  );
}

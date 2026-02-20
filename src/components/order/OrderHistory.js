import React, { useContext } from 'react';
import { OrderContext } from '../../context/OrderContext';
import './OrderHistory.css';

function fmtDate(iso) {
  try { return new Date(iso).toLocaleString(); } catch { return iso; }
}

export default function OrderHistory() {
  const { orders } = useContext(OrderContext);

  if (orders.length === 0) {
    return (
      <div className="empty-orders">
        <div className="empty-orders-icon">📦</div>
        <p className="empty-orders-text">No orders yet</p>
        <p className="empty-orders-subtext">Start shopping to place your first order</p>
      </div>
    );
  }

  return (
    <div className="orders-list-container">
      {orders.map(order => (
        <div key={order.id} className="order-card">
          <div className="order-header">
            <div className="order-title-section">
              <h3 className="order-number">Order #{order.id}</h3>
              <p className="order-date">{fmtDate(order.createdAt)}</p>
            </div>
            <div className="order-status-section">
              <div className="order-amount">Rs {Number(order.amount || 0).toFixed(2)}</div>
              <span className={`order-status ${order.payment?.status === 'success' ? 'completed' : 'pending'}`}>
                {order.payment?.status === 'success' ? '✓ Completed' : '⏳ Pending'}
              </span>
            </div>
          </div>

          <div className="order-items">
            <h4 className="items-title">Items Ordered</h4>
            <div className="items-grid">
              {order.items?.map((item, i) => (
                <div key={i} className="order-item">
                  <div className="order-item-icon">📦</div>
                  <div className="order-item-info">
                    <p className="item-name">{item.title}</p>
                    <p className="item-qty">Qty: <strong>{item.qty || 1}</strong></p>
                  </div>
                  <div className="order-item-price">
                    Rs {(item.price * (item.qty || 1)).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="order-footer">
            <div className="order-details-grid">
              <div className="detail-item">
                <span className="detail-label">Subtotal</span>
                <span className="detail-value">Rs {Number(order.amount || 0).toFixed(2)}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Shipping</span>
                <span className="detail-value shipping">Free</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Payment</span>
                <span className="detail-value">{order.payment?.status || 'n/a'}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

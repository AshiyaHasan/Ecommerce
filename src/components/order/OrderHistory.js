import React, { useContext } from 'react';
import { OrderContext } from '../../context/OrderContext';

function fmtDate(iso) {
  try { return new Date(iso).toLocaleString(); } catch { return iso; }
}

export default function OrderHistory() {
  const { orders } = useContext(OrderContext);
  return (
    <div>
      <h3>Order History</h3>
      {orders.length === 0 ? (
        <div>No orders</div>
      ) : (
        <div style={{ display: 'grid', gap: 12 }}>
          {orders.map(o => (
            <div key={o.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontWeight: 700 }}>Order #{o.id}</div>
                  <div className="muted">{fmtDate(o.createdAt)}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: 700 }}>Rs {Number(o.amount || 0).toFixed(2)}</div>
                  <div className="muted">Payment: {o.payment?.status || 'n/a'}</div>
                </div>
              </div>
              <div style={{ marginTop: 8 }}>
                <ul>
                  {o.items?.map((it, i) => (
                    <li key={i}>{it.title} {it.qty ? `x${it.qty}` : ''} — Rs {(it.price * (it.qty||1)).toFixed(2)}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

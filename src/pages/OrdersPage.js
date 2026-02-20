import React from 'react';
import OrderHistory from '../components/order/OrderHistory';
import './OrdersPage.css';

export default function OrdersPage() {
  return (
    <div className="orders-page">
      <div className="orders-header">
        <h1>Order History</h1>
        <p>Track your past purchases</p>
      </div>
      <OrderHistory />
    </div>
  );
}

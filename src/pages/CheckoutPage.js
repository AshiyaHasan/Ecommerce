import React from 'react';
import Checkout from '../components/order/Checkout';
import './CheckoutPage.css';

export default function CheckoutPage() {
  return (
    <div className="checkout-page">
      <div className="checkout-header">
        <h1>Secure Checkout</h1>
        <p>Complete your purchase safely</p>
      </div>
      <Checkout />
    </div>
  );
}

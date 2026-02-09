import React from 'react';

export default function PaymentResult({ result }) {
  if (!result) return null;
  return (
    <div>
      <h4>Payment {result.status}</h4>
      <div>Payment ID: {result.id}</div>
    </div>
  );
}

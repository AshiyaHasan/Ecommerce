import React, { useState } from 'react';
import cardValidationService from '../../services/cardValidationService';

export default function PaymentForm({ onSubmit }) {
  const [card, setCard] = useState({ cardNumber: '', expiry: '', cvv: '' });
  const [error, setError] = useState(null);

  const handleSubmit = e => {
    e.preventDefault();
    if (!cardValidationService.validate(card)) return setError('Invalid card');
    setError(null);
    onSubmit(card);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Card number" value={card.cardNumber} onChange={e => setCard({ ...card, cardNumber: e.target.value })} />
      <input placeholder="Expiry" value={card.expiry} onChange={e => setCard({ ...card, expiry: e.target.value })} />
      <input placeholder="CVV" value={card.cvv} onChange={e => setCard({ ...card, cvv: e.target.value })} />
      <button type="submit">Pay</button>
      {error && <div style={{ color: 'red' }}>{error}</div>}
    </form>
  );
}

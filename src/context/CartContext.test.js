import React, { useContext } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CartProvider, CartContext } from './CartContext';

function TestHarness() {
  const { cart, addToCart } = useContext(CartContext);
  return (
    <div>
      <button
        onClick={() => addToCart({ id: 2, title: 'Hat', price: 10.0, qty: 1 })}
      >
        Add 1
      </button>
      <button
        onClick={() => addToCart({ id: 2, title: 'Hat', price: 10.0, qty: 2 })}
      >
        Add 2
      </button>
      <div data-testid="cart-json">{JSON.stringify(cart)}</div>
    </div>
  );
}

describe('CartContext', () => {
  it('merges duplicate items and updates quantity', async () => {
    render(
      <CartProvider>
        <TestHarness />
      </CartProvider>
    );

    const add1 = screen.getByText('Add 1');
    const add2 = screen.getByText('Add 2');
    await userEvent.click(add1);
    await userEvent.click(add2);

    const cartJson = screen.getByTestId('cart-json').textContent;
    const cart = JSON.parse(cartJson);
    expect(cart).toHaveLength(1);
    expect(cart[0].id).toBe(2);
    expect(cart[0].qty).toBe(3);
  });
});

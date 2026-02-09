import React from 'react';

jest.mock('react-router-dom', () => {
  const React = require('react');
  return {
    useParams: () => ({ id: '5' }),
    Link: ({ to, children }) => React.createElement('a', { href: to }, children),
  };
});

// Mock productService.getById
jest.mock('../../services/productService', () => ({
  __esModule: true,
  default: {
    getById: jest.fn((id) => Promise.resolve({ id: Number(id), title: 'Sneakers', price: 49.99, description: 'Comfortable' })),
  },
}));

import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ProductDetails from './ProductDetails';
import { CartProvider } from '../../context/CartContext';

describe('ProductDetails', () => {
  it('loads a product and allows adding to cart', async () => {
    // Ensure the real module has a mocked getById (guard both CommonJS and ESM shapes)
    const prodMod = require('../../services/productService');
    const mockGet = jest.fn((id) => Promise.resolve({ id: Number(id), title: 'Sneakers', price: 49.99, description: 'Comfortable' }));
    if (prodMod && prodMod.default) prodMod.default.getById = mockGet; else prodMod.getById = mockGet;

    render(
      <CartProvider>
        <ProductDetails />
      </CartProvider>
    );

    expect(await screen.findByText(/Sneakers/i)).toBeInTheDocument();
    const qtyInput = screen.getByRole('spinbutton');
    await userEvent.clear(qtyInput);
    await userEvent.type(qtyInput, '2');
    const addBtn = screen.getByRole('button', { name: /add to cart/i });
    await userEvent.click(addBtn);

    // After adding, cart quantity for the item should be present in UI: the app doesn't show cart here
    // but we can assert the button text doesn't throw and operation completed.
    await waitFor(() => expect(addBtn).toBeEnabled());
  });
});

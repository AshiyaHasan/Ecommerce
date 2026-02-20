import React from 'react';
import { render, screen } from '@testing-library/react';

jest.mock('react-router-dom', () => {
  const React = require('react');
  return {
    Link: ({ to, children }) => React.createElement('a', { href: to }, children),
  };
});

import ProductCard from './ProductCard';

describe('ProductCard', () => {
  it('renders product title, price and links to details', () => {
    const product = { id: 1, title: 'T-Shirt', price: 19.99, description: 'Nice tee' };
    render(<ProductCard product={product} />);

    expect(screen.getByText(/T-Shirt/i)).toBeInTheDocument();
    expect(screen.getByText(/Rs 19.99/i)).toBeInTheDocument();
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/products/1');
  });
});

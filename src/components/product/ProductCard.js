import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  return (
    <Link to={`/products/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
      <div className="product-card">
        <h4>{product.title}</h4>
        <p>{product.description}</p>
        <div style={{ fontWeight: 700 }}>Rs {product.price}</div>
        <div style={{ marginTop: 8 }}>
          <button className="btn">View</button>
        </div>
      </div>
    </Link>
  );
}

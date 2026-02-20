import React from 'react';
import { Link } from 'react-router-dom';
import './ProductCard.css';

export default function ProductCard({ product }) {
  return (
    <Link to={`/products/${product.id}`} className="product-card-link">
      <div className="product-card">
        <div className="product-image">
          <div className="image-placeholder">{product.image || '📦'}</div>
        </div>
        <div className="product-info">
          <h3 className="product-title">{product.title}</h3>
          <p className="product-description">{product.description}</p>
          <div className="product-footer">
            <div className="product-price">Rs {product.price}</div>
            <button className="product-btn">View Details</button>
          </div>
        </div>
      </div>
    </Link>
  );
}

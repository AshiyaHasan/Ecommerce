import React from 'react';
import ProductList from '../components/product/ProductList';
import './ProductsPage.css';

export default function ProductsPage() {
  return (
    <div className="products-page">
      <div className="products-header">
        <h1>Our Products</h1>
        <p>Explore our collection of premium products</p>
      </div>
      <ProductList />
    </div>
  );
}

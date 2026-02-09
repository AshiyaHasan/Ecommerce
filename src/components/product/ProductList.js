import React, { useEffect, useState } from 'react';
import productService from '../../services/productService';
import ProductCard from './ProductCard';

export default function ProductList() {
  const [products, setProducts] = useState([]);
  useEffect(() => { productService.list().then(setProducts); }, []);
  return (
    <div className="product-grid">
      {products.map(p => <ProductCard key={p.id} product={p} />)}
    </div>
  );
}

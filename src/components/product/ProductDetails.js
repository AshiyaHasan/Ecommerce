import React, { useEffect, useState, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import productService from '../../services/productService';
import { CartContext } from '../../context/CartContext';

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useContext(CartContext);
  const [qty, setQty] = useState(1);
  useEffect(() => { productService.getById(id).then(setProduct); }, [id]);
  if (!product) return <div className="center">Loading...</div>;

  const handleAdd = () => {
    addToCart({ id: product.id, title: product.title, price: product.price, qty });
  };

  return (
    <div className="card product-details" style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 20, alignItems: 'start' }}>
      <div style={{ background: '#fafafa', border: '1px solid #eef1f6', borderRadius: 6, padding: 12, minHeight: 180, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: '100%', textAlign: 'center', color: '#94a3b8' }}>
          <div style={{ fontSize: 64 }}>📦</div>
          <div className="muted">Product image</div>
        </div>
      </div>
      <div>
        <Link to="/products" style={{ color: '#6b7280', textDecoration: 'none' }}>← Back to products</Link>
        <h2 style={{ marginTop: 8 }}>{product.title}</h2>
        <p className="muted">{product.description}</p>
        <div style={{ margin: '12px 0', fontWeight: 700, fontSize: 20 }}>Rs {product.price}</div>

        <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginTop: 8 }}>
          <label style={{ marginRight: 8 }}>Quantity</label>
          <input className="card-qty" type="number" min="1" value={qty} onChange={e => setQty(Number(e.target.value || 1))} style={{ width: 80 }} />
          <button className="btn" onClick={handleAdd}>Add to cart</button>
        </div>
      </div>
    </div>
  );
}

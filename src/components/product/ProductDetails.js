import React, { useEffect, useState, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import productService from '../../services/productService';
import { CartContext } from '../../context/CartContext';
import './ProductDetails.css';

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useContext(CartContext);
  const [qty, setQty] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => { 
    productService.getById(id).then(setProduct); 
  }, [id]);

  if (!product) return <div className="loading">Loading...</div>;

  const handleAdd = () => {
    addToCart({ id: product.id, title: product.title, price: product.price, image: product.image, qty });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const inStock = product.stock > 0;
  const lowStock = product.stock < 10;

  return (
    <div className="product-details-page">
      <Link to="/products" className="back-link">← Back to Products</Link>
      
      <div className="product-details-container">
        <div className="product-image-section">
          <div className="product-image-large">
            <div className="image-content">{product.image || '📦'}</div>
          </div>
          {lowStock && inStock && (
            <div className="stock-warning">Only {product.stock} left!</div>
          )}
        </div>

        <div className="product-info-section">
          <h1 className="product-title-large">{product.title}</h1>
          
          <div className="product-meta">
            <span className={`stock-badge ${inStock ? 'in-stock' : 'out-of-stock'}`}>
              {inStock ? `✓ In Stock (${product.stock})` : '✗ Out of Stock'}
            </span>
          </div>

          <p className="product-description-large">{product.description}</p>

          <div className="price-section">
            <span className="price-label">Price</span>
            <div className="price-display">Rs {product.price}</div>
          </div>

          <div className="purchase-section">
            <div className="quantity-selector">
              <label htmlFor="qty-input" className="qty-label">Quantity:</label>
              <div className="qty-input-group">
                <button 
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="qty-btn"
                >
                  −
                </button>
                <input 
                  id="qty-input"
                  type="number" 
                  min="1" 
                  max={product.stock}
                  value={qty} 
                  onChange={e => setQty(Math.max(1, Math.min(product.stock, Number(e.target.value || 1))))}
                  className="qty-input"
                />
                <button 
                  onClick={() => setQty(Math.min(product.stock, qty + 1))}
                  className="qty-btn"
                >
                  +
                </button>
              </div>
              <button 
              onClick={handleAdd}
              disabled={!inStock}
              className={`add-to-cart-btn ${addedToCart ? 'added' : ''} ${!inStock ? 'disabled' : ''}`}
            >
              {addedToCart ? '✓ Added to Cart!' : 'Add to Cart'}
            </button>
            </div>

          </div>

          <div className="product-features">
            <h3>Product Highlights</h3>
            <ul>
              <li>✓ Quality assured product</li>
              <li>✓ Fast shipping available</li>
              <li>✓ Easy returns & exchange</li>
              <li>✓ Secure payment options</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

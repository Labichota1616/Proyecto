import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div className="product-card">
      <img src={product.image || 'placeholder.jpg'} alt={product.name} className="product-card__image" />
      <div className="product-card__content">
        <h3 className="product-card__name">{product.name}</h3>
        <p className="product-card__price">${product.price.toFixed(2)}</p>
        <p className="product-card__desc">{product.short_desc}</p>
        <div className="product-card__actions">
          <Link to={`/producto/${product.id}`} className="product-card__link">Ver Detalle</Link>
          <button onClick={() => onAddToCart(product)} className="product-card__button">
            Añadir
          </button>
        </div>
      </div>
    </div>
  );
};
export default ProductCard;
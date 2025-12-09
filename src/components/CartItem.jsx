import React from 'react';

const CartItem = ({ item, onRemove }) => {
  return (
    <div className="cart-item">
      {/* El nombre del producto ocupa la primera columna */}
      <span className="cart-item__name">{item.name}</span>
      
      {/* Mostramos el precio unitario (Opcional, pero útil para contexto) */}
      <span className="cart-item__price-unit">${item.price.toFixed(2)} c/u</span>

      {/* Cantidad */}
      <span className="cart-item__quantity">x{item.quantity}</span>

      {/* Total */}
      <span className="cart-item__total">${(item.price * item.quantity).toFixed(2)}</span>
      
      {/* Botón de eliminar */}
      <div className="cart-item__actions">
        <button onClick={() => onRemove(item.id)} className="cart-item__remove-button">
          Eliminar
        </button>
      </div>
    </div>
  );
};
export default CartItem;
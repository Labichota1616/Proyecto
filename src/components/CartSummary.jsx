import React from 'react';

const CartSummary = ({ total, onCheckout }) => (
    <div className="cart-summary">
        <h3 className="cart-summary__title">Resumen del Carrito</h3>
        <p className="cart-summary__total">Subtotal: <span>${total.toFixed(2)}</span></p>
        <button onClick={onCheckout} className="cart-summary__button">
            Proceder al Pago
        </button>
    </div>
);
export default CartSummary;
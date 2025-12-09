import React from 'react';
import PageTitle from '../components/PageTitle';
import useCart from '../hooks/useCart';

const CartPage = () => {
    const { cartItems, removeItem } = useCart();
    
    // Calcular el total
    const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const tax = subtotal * 0.16; // Impuesto del 16% (ejemplo)
    const total = subtotal + tax;

    return (
        <div className="main-content">
            <PageTitle title="Tu Carrito de Compras" />
            
            <div className="cart-container">
                {cartItems.length === 0 ? (
                    <p style={{textAlign: 'center', marginTop: '30px'}}>Tu carrito está vacío.</p>
                ) : (
                    <>
                        {/* Lista de Productos */}
                        <div className="cart-list">
                            {cartItems.map(item => (
                                <div key={item.id} className="cart-item">
                                    <img src={item.image} alt={item.name} className="cart-item__image" />
                                    <div className="cart-item__details">
                                        <h3>{item.name}</h3>
                                        <p>Precio: ${item.price.toFixed(2)}</p>
                                        <p>Cantidad: {item.quantity}</p>
                                        <p>Total: ${(item.price * item.quantity).toFixed(2)}</p>
                                    </div>
                                    <button 
                                        onClick={() => removeItem(item.id)} 
                                        className="cart-item__remove-button"
                                    >
                                        Eliminar
                                    </button>
                                </div>
                            ))}
                        </div>

                        {/* Resumen del Pedido */}
                        <div className="cart-summary">
                            <h3>Resumen del Pedido</h3>
                            <div className="summary-line">
                                <span>Subtotal:</span>
                                <span>${subtotal.toFixed(2)}</span>
                            </div>
                            <div className="summary-line">
                                <span>Impuestos (16%):</span>
                                <span>${tax.toFixed(2)}</span>
                            </div>
                            <div className="summary-total">
                                <span>Total a pagar:</span>
                                <span>${total.toFixed(2)}</span>
                            </div>
                            
                            <button className="login-form__button login-form__button--primary" style={{width: '100%', marginTop: '20px'}}>
                                Proceder al Pago
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default CartPage;
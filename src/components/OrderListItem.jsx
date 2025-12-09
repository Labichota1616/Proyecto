import React from 'react';

const OrderListItem = ({ order, onUpdateStatus }) => {
    // Definimos el color basado en el estatus actual para el CSS (BEM)
    const statusClass = `order-list-item__status--${order.status.toLowerCase()}`;
    
    // Función que se ejecuta al hacer clic
    const handleUpdate = () => {
        // Llama a la función que pasamos desde OrdersPage, enviando el ID del pedido.
        onUpdateStatus(order.id);
    };

    return (
        <div className="order-list-item">
            <h4 className="order-list-item__id">Orden: {order.id}</h4>
            <div className="order-list-item__details">
                <p className="order-list-item__detail">Fecha: {order.date}</p>
                <p className="order-list-item__detail">Total: ${order.total.toFixed(2)}</p>
                <span className={`order-list-item__status ${statusClass}`}>{order.status}</span>
            </div>
            
            {/* Nuevo Botón de Actualización de Estatus */}
            {order.status !== 'Entregado' && (
                 <button 
                    onClick={handleUpdate} 
                    className="order-list-item__button--update"
                 >
                    Actualizar Estatus
                 </button>
            )}
        </div>
    );
};
export default OrderListItem;
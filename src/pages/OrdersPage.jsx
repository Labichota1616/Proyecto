import React, { useState, useEffect } from 'react';
import PageTitle from '../components/PageTitle';

const MOCK_ORDERS = [
    {
        id: 'ORD-1001',
        date: '2025-11-20',
        status: 'Enviado', 
        total: 1650.99,
        items: [
            { name: 'Laptop Ultrabook Pro 2025', quantity: 1, price: 1499.00 },
            { name: 'Auriculares Pro X', quantity: 1, price: 151.99 },
        ],
    },
    {
        id: 'ORD-1002',
        date: '2025-11-28',
        status: 'Entregado', 
        total: 654.88,
        items: [
            { name: 'Cámara Réflex Z1', quantity: 1, price: 549.90 },
            { name: 'Power Bank 20000mAh', quantity: 1, price: 45.00 },
            { name: 'Cable USB-C de Lujo', quantity: 2, price: 29.99 },
        ],
    },
    {
        id: 'ORD-1003',
        date: '2025-12-05',
        status: 'Pendiente', 
        total: 89.00,
        items: [
            { name: 'Funda Piel Smartphone', quantity: 1, price: 89.00 },
        ],
    },
];

const OrderCard = ({ order }) => {

    const getStatusClass = (status) => {
        switch (status) {
            case 'Enviado':
                return 'order-card__status--shipped';
            case 'Entregado':
                return 'order-card__status--delivered';
            case 'Pendiente':
                return 'order-card__status--pending';
            default:
                return '';
        }
    };

    return (
        <div className="order-card">
            <div className="order-card__header">
                <h3 className="order-card__id">Pedido #{order.id}</h3>
                <span className={`order-card__status ${getStatusClass(order.status)}`}>
                    {order.status}
                </span>
            </div>

            <div className="order-card__details">
                <p className="order-card__info-line">
                    <span className="order-card__label">Fecha:</span> {order.date}
                </p>
                <p className="order-card__info-line order-card__info-line--total">
                    <span className="order-card__label">Total:</span> ${order.total.toFixed(2)}
                </p>
            </div>

            <div className="order-card__products">
                <p className="order-card__products-title">Artículos ({order.items.length}):</p>
                <ul className="order-card__product-list">
                    {order.items.map((item, index) => (
                        <li key={index} className="order-card__product-item">
                            {item.name} ({item.quantity}x) - ${item.price.toFixed(2)}
                        </li>
                    ))}
                </ul>
            </div>
            
            <button className="order-card__button order-card__button--view">
                Ver Factura
            </button>
        </div>
    );
};

const OrdersPage = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setTimeout(() => {
            setOrders(MOCK_ORDERS);
            setLoading(false);
        }, 800);
    }, []);

    if (loading) {
        return <div className="main-content"><p className="loading-state">Recuperando historial de pedidos...</p></div>;
    }

    return (
        <div className="main-content">
            <PageTitle title="Historial de Mis Pedidos" />
            <p className="subtitle">Revisa el estado de tus compras y descarga tus facturas.</p>
            
            <div className="orders-list-container">
                {orders.length === 0 ? (
                    <p className="no-orders">Aún no has realizado ningún pedido.</p>
                ) : (
                    orders.map(order => (
                        <OrderCard key={order.id} order={order} />
                    ))
                )}
            </div>
        </div>
    );
};

export default OrdersPage;
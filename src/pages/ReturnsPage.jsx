import React, { useState } from 'react';
import PageTitle from '../components/PageTitle';

const ReturnsPage = () => {
    const [orderId, setOrderId] = useState('');
    const [reason, setReason] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (orderId.trim() === '') return;
        setIsSubmitted(true);
    };

    if (isSubmitted) {
        return (
            <div className="main-content">
                <div className="return-success-container">
                    <i className="fas fa-check-circle success-icon"></i>
                    <PageTitle title="Solicitud Procesada" />
                    <p>Tu proceso de devolución para el pedido **#{orderId}** está en revisión.</p>
                    <p className="detail-text">Nuestro equipo de soporte te contactará para las instrucciones de envío en breve.</p>
                    <button 
                        onClick={() => window.history.back()}
                        className="login-form__button login-form__button--primary" 
                        style={{marginTop: '25px', width: 'auto'}}
                    >
                        Volver al Catálogo
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="main-content">
            <div className="login-form-container">
                <PageTitle title="Devolución de Productos" />
                <p className="description" style={{textAlign: 'center', marginBottom: '30px', color: '#bdc3c7'}}>
                    Garantía de satisfacción. Inicia tu proceso de devolución aquí.
                </p>
                
                <form onSubmit={handleSubmit} className="login-form">
                    
                    <div className="login-form__group">
                        <label htmlFor="orderId">Número de Pedido</label>
                        <input
                            id="orderId"
                            type="text"
                            value={orderId}
                            onChange={(e) => setOrderId(e.target.value)}
                            className="login-form__input"
                            placeholder="Ej. ORD-2025-LUX"
                            required
                        />
                    </div>
                    
                    <div className="login-form__group">
                        <label htmlFor="reason">Motivo Principal</label>
                        <select
                            id="reason"
                            value={reason}
                            onChange={(e) => setReason(e.target.value)}
                            className="login-form__input"
                            required
                        >
                            <option value="">-- Selecciona un motivo --</option>
                            <option value="defecto">Artículo no funcional</option>
                            <option value="incorrecto">Recibí el artículo equivocado</option>
                            <option value="arrepentimiento">Ya no lo quiero</option>
                        </select>
                    </div>

                    <button type="submit" className="login-form__button login-form__button--primary">
                        Enviar Solicitud
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ReturnsPage;
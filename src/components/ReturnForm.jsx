import React, { useState } from 'react';

const ReturnForm = () => {
    const [orderId, setOrderId] = useState(''); // Estado para el ID
    const [reason, setReason] = useState('');   // Estado para la razón
    const [message, setMessage] = useState(''); // Estado para el mensaje de confirmación

    const handleSubmit = (e) => {
        e.preventDefault();
        setMessage(`Solicitud de devolución para la orden ${orderId} enviada.`);
        // Lógica mock de envío (esto se conectaría al Back-end en la Actividad 3)
    };

    return (
        <form onSubmit={handleSubmit} className="return-form">
            <label className="return-form__label">
                ID de Pedido:
                <input 
                    type="text" 
                    value={orderId} 
                    onChange={(e) => setOrderId(e.target.value)} 
                    required 
                    className="return-form__input"
                />
            </label>
            <label className="return-form__label">
                Razón de la devolución:
                <textarea 
                    value={reason} 
                    onChange={(e) => setReason(e.target.value)} 
                    required 
                    className="return-form__textarea"
                ></textarea>
            </label>
            <button type="submit" className="return-form__button">Solicitar Devolución</button>
            {message && <p className="return-form__message">{message}</p>}
        </form>
    );
};
export default ReturnForm;
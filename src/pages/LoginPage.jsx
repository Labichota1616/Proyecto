import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageTitle from '../components/PageTitle';
import useAuth from '../hooks/useAuth';

const LoginPage = () => {
    // Hooks necesarios
    const navigate = useNavigate();
    const { login, isLoggedIn } = useAuth(); // Usamos el hook de autenticación

    // Estados para el formulario
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    // Si el usuario ya está logeado y navega a la raíz (/), redirigir a /home inmediatamente
    if (isLoggedIn) {
        // Redirige al inicio de la tienda protegida
        navigate('/home', { replace: true }); 
        return null; 
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        // 🔑 CREDENCIALES FIJAS DE SIMULACIÓN (MOCK)
        const MOCK_USER = 'admin'; 
        const MOCK_PASS = 'tiendaluxury'; 
        
        // 1. Lógica de validación
        if (username === MOCK_USER && password === MOCK_PASS) {
            
            // 2. Simular inicio de sesión exitoso
            login(); 
            
            // 3. Redirección a la página principal protegida de la tienda
            navigate('/home', { replace: true }); 

        } else {
            // 4. Mostrar error si las credenciales no coinciden
            setError('Credenciales incorrectas. El usuario debe ser "admin" y la contraseña "tiendaluxury".');
        }
    };

    return (
        <div className="main-content">
            <div className="login-form-container">
                <PageTitle title="Acceso de Usuario" />
                <p className="subtitle">
                    Ingresa tus credenciales para acceder a Store Luxury.
                </p>

                <form onSubmit={handleSubmit}>
                    
                    {/* Mensaje de Error */}
                    {error && <p style={{color: 'var(--color-danger)', textAlign: 'center', fontWeight: 'bold'}}>{error}</p>}

                    <div className="login-form__group">
                        <label htmlFor="username">Usuario:</label>
                        <input
                            type="text"
                            id="username"
                            className="login-form__input"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Usuario: admin"
                            required
                        />
                    </div>

                    <div className="login-form__group">
                        <label htmlFor="password">Contraseña:</label>
                        <input
                            type="password"
                            id="password"
                            className="login-form__input"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Contraseña: tiendaluxury"
                            required
                        />
                    </div>

                    <button type="submit" className="login-form__button--primary">
                        Iniciar Sesión
                    </button>
                </form>
            </div>
        </div>
    );
};

export default LoginPage;
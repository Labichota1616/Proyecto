import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

/**
 * Componente de Ruta Protegida.
 * Redirige al usuario al Login si no está autenticado.
 * @param {object} children - El componente de página que se desea renderizar.
 */
const ProtectedRoute = ({ children }) => {
    const { isLoggedIn, isLoading } = useAuth();
    const location = useLocation();

    // Opcional: Si el hook maneja un estado de carga (ej. chequeando token)
    if (isLoading) {
        return <div className="main-content">Cargando autenticación...</div>;
    }

    if (!isLoggedIn) {
        // Redirige a la página de login.
        // El 'replace: true' asegura que el usuario no pueda volver con el botón "Atrás".
        // State opcional para saber a dónde volver después del login
        return <Navigate to="/" state={{ from: location }} replace />;
    }

    return children;
};

export default ProtectedRoute;
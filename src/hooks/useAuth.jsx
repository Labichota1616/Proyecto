import React, { createContext, useContext, useState, useEffect } from 'react';

// 1. Crear el Contexto para compartir el estado de autenticación
const AuthContext = createContext(null);

// 2. Crear el Proveedor (Provider) que manejará la lógica de autenticación
export const AuthProvider = ({ children }) => {
    
    // Estado de Autenticación: Inicializa leyendo de localStorage para persistir la sesión.
    // Si 'isLoggedIn' en localStorage es 'true', el usuario está logeado.
    const [isLoggedIn, setIsLoggedIn] = useState(() => {
        // La función de inicialización se ejecuta solo una vez al inicio.
        return localStorage.getItem('isLoggedIn') === 'true';
    });
    
    // Estado de Carga: Necesario para evitar que ProtectedRoute redirija antes de leer localStorage.
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Simula un pequeño retraso para asegurar que la lectura de localStorage se complete
        // antes de que ProtectedRoute actúe.
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 50); 
        
        return () => clearTimeout(timer);
    }, []);

    // Función para simular el inicio de sesión
    const login = () => {
        setIsLoggedIn(true);
        localStorage.setItem('isLoggedIn', 'true');
    };

    // Función para simular el cierre de sesión
    const logout = () => {
        setIsLoggedIn(false);
        localStorage.removeItem('isLoggedIn');
    };

    const value = {
        isLoggedIn,
        login,
        logout,
        isLoading // Exponemos el estado de carga
    };

    return (
        <AuthContext.Provider value={value}>
            {/* Solo renderiza los hijos cuando la carga ha terminado */}
            {!isLoading && children} 
            {/* Opcional: Mostrar un mensaje mientras se verifica el estado */}
            {isLoading && (
                <div style={{ padding: '50px', textAlign: 'center', color: '#bdc3c7' }}>
                    Verificando sesión...
                </div>
            )}
        </AuthContext.Provider>
    );
};

// 3. Crear el Custom Hook (useAuth) para consumir el contexto fácilmente
const useAuth = () => {
    return useContext(AuthContext);
};

export default useAuth;
import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext); 

export const AuthProvider = ({ children }) => {
    // CRITERIO 2: Uso de useState
    const [isLoggedIn, setIsLoggedIn] = useState(false); 
    const [user, setUser] = useState(null);

    const login = (username) => {
        setIsLoggedIn(true);
        setUser({ username, role: 'user' });
    };

    const logout = () => {
        setIsLoggedIn(false);
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ isLoggedIn, user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
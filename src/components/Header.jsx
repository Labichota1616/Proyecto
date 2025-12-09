import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useCart from '../hooks/useCart';
import useAuth from '../hooks/useAuth'; 

const Header = () => {
    const { totalItems } = useCart();
    const navigate = useNavigate();
    const { isLoggedIn, logout } = useAuth(); 

    const handleAuthClick = () => {
        if (isLoggedIn) {
            logout();
            // Después de cerrar sesión, siempre vamos al login (ruta raíz)
            navigate('/', { replace: true }); 
        } else {
            // 🔑 CORRECCIÓN: Navegar a la ruta raíz (/) que ahora carga LoginPage.
            navigate('/'); 
        }
    };

    return (
        <header className="header">
            <Link to="/" className="header__logo">
                <i className="fas fa-crown"></i> Store Luxury
            </Link>

            <nav className="header__nav">
                {/* Estas rutas están protegidas, el usuario solo debe acceder a ellas si está logeado */}
                <Link to="/productos" className="header__link">Catálogo</Link>
                <Link to="/mis-pedidos" className="header__link">Mis Pedidos</Link>
                <Link to="/devoluciones" className="header__link">Devoluciones</Link>
            </nav>
            
            <div className="header__actions">
                <button 
                    onClick={handleAuthClick} 
                    className={`header__button header__button--${isLoggedIn ? 'logout' : 'login'}`}
                >
                    {isLoggedIn ? 'Cerrar Sesión' : 'Acceder'}
                </button>
                
                <Link to="/carrito" className="header__cart">
                    <i className="fas fa-shopping-bag"></i>
                    <span className="header__cart-count">{totalItems}</span>
                </Link>
            </div>
        </header>
    );
};

export default Header;
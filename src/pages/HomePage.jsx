import React from 'react';
import PageTitle from '../components/PageTitle';
import { Link } from 'react-router-dom';

// NOTA: Para simplicidad de "copiar y pegar", repetimos el Mock Data. 
// En una app real, este array debería estar en un archivo compartido (ej: data/mockProducts.js).
const MOCK_PRODUCTS = [
    { 
        id: 1, 
        name: "Iphone 16 pro", 
        price: 17699.99, 
        description: "El mejor smartphone del año.", 
        image: "/images/Celular.jpg" 
    },
    { 
        id: 2, 
        name: "Laptop Ultrabook Pro 2025", 
        price: 1499.00, 
        description: "Rendimiento y portabilidad extrema.", 
        image: "/images/computadora.jpg" 
    },
    { 
        id: 3, 
        name: "Auriculares Pro X", 
        price: 189.50, 
        description: "Cancelación de ruido premium.", 
        image: "/images/audios.jpg" 
    },
    { 
        id: 4, 
        name: "Cámara canon", 
        price: 1549.00, 
        description: "Cámara profesional para principiantes.", 
        image: "/images/camara.jpg" 
    },
    { 
        id: 5, 
        name: "Monitor Curvo 34\"", 
        price: 1450.00, 
        description: "Experiencia inmersiva para gaming y trabajo.", 
        image: "/images/curvo.jpeg" 
    },
    { 
        id: 6, 
        name: "Teclado Mecánico RGB", 
        price: 295.00, 
        description: "Diseño ergonómico e iluminación personalizable.", 
        image: "/images/teclado.jpg" 
    },
    { 
        id: 7, 
        name: "Consola Gaming Play", 
        price: 599.00, 
        description: "La próxima generación de entretenimiento en casa.", 
        image: "/images/xbox.jpg" 
    },
    { 
        id: 8, 
        name: "Router WiFi 6 Gigabit", 
        price: 120.00, 
        description: "Máxima velocidad y cobertura en tu hogar.", 
        image: "/images/router.jpg" 
    },
    { 
        id: 9, 
        name: "Power Bank 20000mAh", 
        price: 45.00, 
        description: "Carga rápida para todos tus dispositivos.", 
        image: "/images/power.jpg" 
    },
];


const HomePage = () => {
    // Tomamos los primeros 3 productos del catálogo para destacarlos
    const featuredProducts = MOCK_PRODUCTS.slice(0, 3);

    return (
        <div className="main-content home-page">
            
            <PageTitle title="Explora nuestra tienda de tecnología" />
            
            <div className="welcome-section">
                <p>Encuentra las últimas novedades y accesorios al mejor precio.</p>
                
                <Link to="/productos" className="welcome-link" style={{marginTop: '20px'}}>
                    Ver Catálogo Completo
                </Link>
            </div>

            <h3 style={{marginTop: '40px', color: '#34495e'}}>Sección de Destacados</h3>
            
            <div className="product-list" style={{maxWidth: '1200px', margin: '20px auto'}}>
                
                {/* 🔑 USAMOS MAP PARA RENDERIZAR DINÁMICAMENTE LOS DESTACADOS */}
                {featuredProducts.map((product) => (
                    <div className="product-card" key={product.id}>
                        {/* IMAGEN DEL CATÁLOGO */}
                        <img 
                            src={product.image} 
                            alt={product.name} 
                            className="product-card__image"
                        />
                        <div className="product-card__content">
                            <h3 style={{margin: '0'}}>{product.name}</h3>
                            <p className="product-card__price">${product.price.toFixed(2)}</p>
                            {/* ENLACE AL DETALLE DE PRODUCTO */}
                            <Link to={`/producto/${product.id}`} className="product-card__link">Ver Detalle</Link>
                        </div>
                    </div>
                ))}
                {/* 🔑 FIN DEL MAPEO DINÁMICO */}

            </div>
            
            <footer style={{
                textAlign: 'center', 
                padding: '20px', 
                backgroundColor: '#2c3e50', 
                color: 'white', 
                marginTop: '40px'
            }}>
                © 2025 StoreApp. Desarrollado con React. Actividad 1
            </footer>
        </div>
    );
};

export default HomePage;
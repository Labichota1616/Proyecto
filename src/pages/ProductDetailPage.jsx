import React from 'react';
import { useParams, Link } from 'react-router-dom';
import PageTitle from '../components/PageTitle';
import useCart from '../hooks/useCart';

// Mock Data con 9 productos para detalle (DEBE SER IDÉNTICO AL DE ProductsPage)
const MOCK_PRODUCTS = [
    { 
        id: 1, 
        name: "Iphone 16 pro", 
        price: 17699.99, 
        description: "El iPhone 16 tiene una pantalla Super Retina XDR de 6.1 pulgadas con resolución de \(2556\times 1179\) píxeles, chip A18 Bionic, sistema de doble cámara con sensor principal de 48 MP y una cámara ultra gran angular con autoenfoque para fotografía macro, diseño de aluminio en varios colores, y opciones de almacenamiento de 128 GB, 256 GB o 512 GB. Además, incluye el chip A18 Bionic y es el primer dispositivo con Apple Intelligence, la nueva plataforma de IA de la compañía. .", 
        longDescription: "Detalles técnicos: Procesador Octa-Core de última generación, 12GB RAM, 256GB Almacenamiento.", 
        image: "/images/Celular.jpg" 
    },
    { 
        id: 2, 
        name: "Laptop Ultrabook Pro 2025", 
        price: 1499.00, 
        description: "La Ultrabook más potente y ligera del mercado.", 
        longDescription: "Detalles técnicos: Procesador Intel Core i9, 32GB RAM, 2TB SSD, chasis de magnesio.", 
        image: "/images/computadora.jpg" 
    },
    { 
        id: 3, 
        name: "Auriculares Pro X", 
        price: 189.50, 
        description: "Cancelación de ruido adaptativa y 30 horas de batería.", 
        longDescription: "Incluye estuche de carga rápida, resistencia al agua IPX4 y control táctil.", 
        image: "/images/audios.jpg" 
    },
    { 
        id: 4, 
        name: "Cámara canon", 
        price: 1549.90, 
        description: "Cámara ideal para comenzar en la fotografía profesional.", 
        longDescription: "Sensor de 24MP, grabación de video 4K, incluye lente 18-55mm.", 
        image: "/images/camara.jpg" 
    },
    { 
        id: 5, 
        name: "Monitor Curvo 34\"", 
        price: 1450.00, 
        description: "Monitor Ultrawide 144Hz para una productividad sin igual.", 
        longDescription: "Resolución WQHD, tiempo de respuesta de 1ms, tecnología FreeSync.", 
        image: "/images/curvo.jpeg" 
    },
    { 
        id: 6, 
        name: "Teclado Mecánico RGB", 
        price: 295.00, 
        description: "Teclado con switches táctiles de alta durabilidad.", 
        longDescription: "Iluminación RGB por tecla, chasis de aluminio, 104 teclas con anti-ghosting.", 
        image: "/images/teclado.jpg" 
    },
    { 
        id: 7, 
        name: "Consola Gaming Play", 
        price: 599.00, 
        description: "Disfruta de juegos en 4K y ray tracing.", 
        longDescription: "Incluye mando inalámbrico, 1TB SSD ultra rápido y acceso a streaming.", 
        image: "/images/xbox.jpg" 
    },
    { 
        id: 8, 
        name: "Router WiFi 6 Gigabit", 
        price: 120.00, 
        description: "Mejora tu conexión con la última tecnología WiFi 6.", 
        longDescription: "Velocidad de hasta 3000 Mbps, doble banda, fácil configuración con aplicación móvil.", 
        image: "/images/router.jpg" 
    },
    { 
        id: 9, 
        name: "Power Bank 20000mAh", 
        price: 45.00, 
        description: "Batería externa de gran capacidad y carga ultrarrápida.", 
        longDescription: "Capacidad de 20000mAh, dos puertos USB-A y un puerto USB-C, indicador LED de batería.", 
        image: "/images/power.jpg" 
    },
];

const ProductDetailPage = () => {
    // 1. Obtener el ID de la URL
    const { id } = useParams();
    // 2. Buscar el producto por ID
    const product = MOCK_PRODUCTS.find(p => p.id === parseInt(id));
    const { addItem } = useCart();

    if (!product) {
        return <div className="main-content"><PageTitle title="Producto No Encontrado" /></div>;
    }

    return (
        <div className="main-content">
            <PageTitle title={product.name} />
            <div className="detail-container">
                {/* 🔑 CLAVE: La etiqueta <img> usa la ruta del objeto producto */}
                <img src={product.image} alt={product.name} className="detail-image" />
                
                <div className="detail-info">
                    <h2>{product.name}</h2>
                    <p>{product.description}</p>
                    <p style={{fontSize: '0.9em', color: '#666'}}>{product.longDescription}</p>
                    <p className="product-card__price" style={{fontSize: '2em', color: '#e67e22'}}>${product.price.toFixed(2)}</p>
                    
                    <button onClick={() => addItem(product)} className="login-form__button login-form__button--primary" style={{marginTop: '20px'}}>
                        Añadir al Carrito
                    </button>

                    <Link to="/productos" style={{marginTop: '15px', display: 'block', color: '#3498db'}}>
                        ← Volver al Catálogo
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ProductDetailPage;
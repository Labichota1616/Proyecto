import React, { useState, useEffect } from 'react';
import PageTitle from '../components/PageTitle';
import useCart from '../hooks/useCart';
import { Link } from 'react-router-dom';

// Datos Mock (Usando nombres de archivo en la carpeta public/images/)
const MOCK_PRODUCTS = [
    { id: 1, name: 'Iphone 16 pro', price: 17699.99, image: 'Celular.jpg', category: 'Telefonia', stock: 5 },
    { id: 2, name: 'Laptop Ultrabook Pro 2025', price: 1499, image: 'computadora.jpg', category: 'Portátiles', stock: 12 },
    { id: 3, name: 'Auriculares Noise Cancelling"', price: 189.0, image: 'audios.jpg', category: 'Accesorios', stock: 8 },
    { id: 4, name: 'camara', price: 1549.00, image: 'camara.jpg', category: 'Fotografía', stock: 20 },
    { id: 5, name: 'Monitor curvo', price: 1450.00, image: 'curvo.jpeg', category: 'Portatiles', stock: 3 },
    { id: 6, name: 'Teclado Gamer', price: 295.00, image: 'teclado.jpg', category: 'Accesorios', stock: 15 },
];

const ProductCard = ({ product }) => {
    const { addItem } = useCart();
    
    // Función para construir la ruta de la imagen desde la carpeta public
    const getImagePath = (imageName) => {
        return `/images/${imageName}`; 
    };

    return (
        <div className="product-card">
            
            {product.image ? (
                <img 
                    src={getImagePath(product.image)} 
                    alt={product.name} 
                    className="product-card__image" 
                />
            ) : (
                <div className="product-card__image-placeholder">
                    <i className="fas fa-box" style={{fontSize: '3em'}}></i>
                </div>
            )}
            
            <div className="product-card__info">
                <h3 className="product-card__name">{product.name}</h3>
                <p className="product-card__category">{product.category}</p>
                <p className="product-card__price">$ {product.price.toFixed(2)}</p>
                
                <div className="product-card__actions">
                    <Link to={`/producto/${product.id}`} className="product-card__button product-card__button--details">
                        Ver
                    </Link>
                    <button 
                        onClick={() => addItem(product)}
                        className="product-card__button product-card__button--add"
                    >
                        Añadir <i className="fas fa-cart-arrow-down"></i>
                    </button>
                </div>
            </div>
        </div>
    );
};

const ProductsPage = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setTimeout(() => {
            setProducts(MOCK_PRODUCTS);
            setLoading(false);
        }, 800);
    }, []);

    if (loading) {
        return <div className="main-content"><p className="loading-state">Cargando la Colección de Lujo...</p></div>;
    }

    return (
        <div className="main-content">
            <PageTitle title="Colección Premium" />
            <p className="subtitle">Máxima tecnología, diseño exclusivo.</p>
            
            <div className="products-list-container">
                {products.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default ProductsPage;
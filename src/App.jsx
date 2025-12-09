import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Proveedores y Hooks (para custom hooks de Auth y Cart [cite: 23, 76])
import { AuthProvider } from './hooks/useAuth'; 
import { CartProvider } from './hooks/useCart';

// Componentes estructurales [cite: 14, 21, 73]
import Header from './components/Header';
import Footer from './components/Footer';

// Componente clave para la seguridad
import ProtectedRoute from './components/ProtectedRoute'; 

// Vistas/Páginas de la Aplicación
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import OrdersPage from './pages/OrdersPage';
import ReturnsPage from './pages/ReturnsPage';
import LoginPage from './pages/LoginPage';


const App = () => (
    <AuthProvider> 
        <CartProvider>
            <Router>
                {/* Header y Footer siempre visibles para una buena UX [cite: 73] */}
                <Header />
                
                <Routes>
                    
                    {/* 1. RUTA DE ACCESO: La ruta raíz es ahora la página de Login. */}
                    <Route path="/" element={<LoginPage />} />

                    {/* 2. RUTAS PROTEGIDAS (Acceso a la Tienda y Funcionalidad Mínima [cite: 33]) */}
                    
                    {/* HOME: Inicio de la tienda una vez logeado */}
                    <Route 
                        path="/home" 
                        element={
                            <ProtectedRoute>
                                <HomePage />
                            </ProtectedRoute>
                        } 
                    />

                    {/* CATÁLOGO DE PRODUCTOS */}
                    <Route 
                        path="/productos" 
                        element={
                            <ProtectedRoute>
                                <ProductsPage />
                            </ProtectedRoute>
                        } 
                    />
                    <Route 
                        path="/producto/:id" 
                        element={
                            <ProtectedRoute>
                                <ProductDetailPage />
                            </ProtectedRoute>
                        } 
                    />
                    
                    {/* CARRITO Y PEDIDOS */}
                    <Route 
                        path="/carrito" 
                        element={
                            <ProtectedRoute>
                                <CartPage />
                            </ProtectedRoute>
                        } 
                    />
                    <Route 
                        path="/mis-pedidos" 
                        element={
                            <ProtectedRoute>
                                <OrdersPage />
                            </ProtectedRoute>
                        } 
                    />
                    
                    {/* DEVOLUCIONES (Funcionalidad mínima requerida [cite: 33]) */}
                    <Route 
                        path="/devoluciones" 
                        element={
                            <ProtectedRoute>
                                <ReturnsPage />
                            </ProtectedRoute>
                        } 
                    />
                    
                    {/* GESTIÓN DE ERRORES (Página 404) */}
                    <Route path="*" element={<div className="main-content"><h1 className="page-title">404 - Página no encontrada</h1></div>} />

                </Routes>
                
                <Footer />
            </Router>
        </CartProvider>
    </AuthProvider>
);

export default App;
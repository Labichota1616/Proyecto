// frontend/src/data/products.js

// Mock de productos de la tienda online (8 productos en total)
export const initialProducts = [
  {
    id: 1,
    name: "Smartphone X20 Pro",
    company: "TechNova",
    category: "Móviles",
    price: 899.99,
    short_desc: "El X20 cuenta con cámara 108MP, batería y pantalla AMOLED.",
    long_desc: "Potencia y diseño en un solo dispositivo. Equipado con el último chip A-15 y 12GB de RAM, este smartphone ofrece un rendimiento inigualable para juegos y multitarea.",
    image: "/images/Celular.jpg"
  },
  {
    id: 2,
    name: "Laptop UltraBook Pro 2025",
    company: "FutureTech",
    category: "Laptops",
    price: 1499.00,
    short_desc: "Ultra delgada con rendimiento de escritorio. 32GB RAM y SSD de 2TB.",
    long_desc: "Perfecta para profesionales. Chasis de aluminio, pantalla 4K y autonomía de 15 horas. Ideal para la edición de video y desarrollo de software.",
    iimage: "/images/computadora.jpg"
  },
  {
    id: 3,
    name: "Auriculares Pro X",
    company: "AudioMax",
    category: "Accesorios",
    price: 189.50,
    short_desc: "Cancelación de ruido activa mejorada y 50 horas de batería. Máximo confort.",
    long_desc: "Disfruta de un sonido cristalino y llamadas claras. Vienen con estuche de carga rápida y son resistentes al sudor y la lluvia. Conexión Bluetooth 5.3.",
    image: "/images/audios.jpg" 
  },
  {
    id: 4,
    name: "Smartwatch Z1 Elite",
    company: "TechNova",
    category: "Wearables",
    price: 249.90,
    short_desc: "Monitoriza tu actividad, ritmo cardíaco y sueño. Resistencia al agua 10ATM.",
    long_desc: "El compañero perfecto para tu vida activa. Notificaciones instantáneas, GPS integrado y monitoreo de oxígeno en sangre. Compatible con Android e iOS.",
    image: "/images/camara.jpg" 
  },
  {
    id: 5,
    name: "Cámara Mirrorless A7",
    company: "PhotoGear",
    category: "Cámaras",
    price: 1899.99,
    short_desc: "Sensor Full Frame de 50MP y grabación de video 8K. Estabilización de 5 ejes.",
    long_desc: "Diseñada para fotógrafos y videógrafos profesionales. Rápida, ligera y con una calidad de imagen espectacular en cualquier condición de luz.",
    image: "/images/cargador.jpg" 
  },
  {
    id: 6,
    name: "Teclado Mecánico RGB",
    company: "GamerPro",
    category: "Accesorios",
    price: 99.99,
    short_desc: "Switches táctiles, anti-ghosting completo y retroiluminación RGB personalizable.",
    long_desc: "Experimenta una respuesta rápida y precisa, ideal para gaming y programación. Construcción de aluminio de alta durabilidad.",
    image: "/images/teclado.jpg" 
  },
  {
    id: 7,
    name: "Drone Plegable D500",
    company: "AeroFly",
    category: "Drones",
    price: 549.00,
    short_desc: "Cámara 4K, 30 minutos de vuelo y modo de seguimiento inteligente.",
    long_desc: "Portátil y fácil de pilotar, captura tomas aéreas impresionantes. Perfecto para viajes y creadores de contenido. Incluye estuche de transporte.",
    image: "/images/dron.jpg" 
  },
  {
    id: 8,
    name: "Consola de Juegos X-Turbo",
    company: "PlayZone",
    category: "Gaming",
    price: 499.00,
    short_desc: "Gráficos 4K 120fps, SSD ultrarrápido y control inalámbrico de próxima generación.",
    long_desc: "Sumérgete en mundos virtuales con tiempos de carga mínimos. Disfruta de una biblioteca de juegos en constante expansión. Incluye un mes de servicio online.",
    image: "/images/xbox.jpg" 
  }
];

// Mock de pedidos para la vista OrdersPage
export const initialOrders = [
    {
        id: "ORD001",
        date: "2025-11-20",
        total: 899.99,
        status: "Entregado"
    },
    {
        id: "ORD002",
        date: "2025-12-01",
        total: 1499.00,
        status: "Enviado"
    },
    {
        id: "ORD003",
        date: "2025-12-08",
        total: 249.90,
        status: "Pendiente"
    },
];
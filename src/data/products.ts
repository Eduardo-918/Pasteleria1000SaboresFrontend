export type Product = {
    id: number;
    title: string;
    description: string;
    category: string;
    price: number;
    imageSrc: string;
  };

export const products: Product[] = [
    {
        id: 1,
        title: "Cheesecake Sin Azúcar",
        description: "Suave y cremoso, este cheesecake es una opción perfecta para disfrutar sin culpa.",
        category: "Productos Sin Azúcar",
        price: 47000,
        imageSrc: "/src/assets/images/descarga.jpg"
    },
    {
        id: 2,
        title: "Tarta de Santiago",
        description: "Tradicional tarta española hecha con almendras, azúcar y huevos, una delicia para los amantes de los postres clásicos.",
        category: "Pastelería Tradicional",
        price: 6000,
        imageSrc: "/src/assets/images/Torta-de-santiago-1fp.jpg"
    },
    {
        id: 3,
        title: "Tiramisú Clásico",
        description: "Un postre italiano individual con capas de café, mascarpone y cacao, perfecto para finalizar cualquier comida.",
        category: "Postres Individuales",
        price: 5500,
        imageSrc: "/src/assets/images/Classic_Tiramisu_L.jpg"
    },
    {
        id: 4,
        title: "Torta Circular de Manjar",
        description: "Torta tradicional chilena con manjar y nueces, un deleite para los amantes de los sabores dulces y clásicos.",
        category: "Tortas Circulares",
        price: 42000,
        imageSrc: "/src/assets/images/descarga (1).jpg"
    },
    {
        id: 5,
        title: "Galletas Veganas de Avena",
        description: "Crujientes y sabrosas, estas galletas son una excelente opción para un snack saludable y vegano.",
        category: "Productos Veganos",
        price: 4500,
        imageSrc: "/src/assets/images/galletas-de-avena-veganas.jpg"
    },
    {
        id: 6,
        title: "Empanada de Manzana",
        description: "Pastelería tradicional rellena de manzanas especiadas, perfecta para un dulce desayuno o merienda.",
        category: "Pastelería Tradicional",
        price: 3000,
        imageSrc: "/src/assets/images/empanada.jpg"
    },
    {
        id: 7,
        title: "Mousse de Chocolate",
        description: "Postre individual cremoso y suabe, hecho con chocolate de alta calidad, ideal para los amantes del chocolate.",
        category: "Postres Individuales",
        price: 5000,
        imageSrc: "/src/assets/images/mousse-de-chocolate-casera.jpg"
    },
    {
        id: 8,
        title: "Torta Especial de Boda",
        description: "Elegante y deliciosa, esta torta está diseñada para ser el centro de atención en cualquier boda.",
        category: "Tortas Especiales",
        price: 60000,
        imageSrc: "/src/assets/images/images.jpg"
    },
    {
        id: 9,
        title: "Torta Sin Azúcar de Naranja",
        description: "Torta ligera y deliciosa, endulzada naturalmente, ideal para quienes buscan opciones más saludables.",
        category: "Productos Sin Azúcar",
        price: 48000,
        imageSrc: "/src/assets/images/Torta-de-naranja-sin-azucar.jpg" 
    },
    {
        id: 10,
        title: "Pan Sin Gluten",
        description: "Suave y esponjoso, ideal para sándwiches o para acompañar cualquier comida.",
        category: "Productos Sin Gluten",
        price: 3500,
        imageSrc: "/src/assets/images/descarga (2).jpg"
    }
]
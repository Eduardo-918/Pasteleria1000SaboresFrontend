export interface Product {  
    id: number;  
    title: string;  
    description: string;  
    category: string; 
    price: number; 
    imageUrl: string; 
}

export interface ProductFormData {
    title: string;
    description: string;
    category: string;
    price: string;
    imageUrl: string;
}

export type Vista = 'lista' | 'crear' | 'editar';

export const category: string[] = [
  'Productos Sin Azúcar',
  'Pastelería Tradicional',
  'Postres Individuales',
  'Tortas Circulares',
  'Productos Veganos',
  'Tortas Especiales',
  'Productos Sin Gluten'
];
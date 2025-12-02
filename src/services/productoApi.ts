import axios from 'axios';
import type { Product } from '../interfaces/products';

const API_BASE_URL = 'http://localhost:8080/api/v1/products';

export class ProductoApi {
  
  static async obtenerTodos(): Promise<Product[]> {
    const response = await axios.get<Product[]>(API_BASE_URL);
    return response.data;
  }

  static async obtenerPorId(id: number): Promise<Product> {
    const response = await axios.get<Product>(`${API_BASE_URL}/${id}`);
    return response.data;
  }

  static async crear(producto: Omit<Product, 'id'>): Promise<Product> {
    const response = await axios.post<Product>(API_BASE_URL, producto);
    return response.data;
  }

  static async actualizar(id: number, producto: Omit<Product, 'id'>): Promise<Product> {
    const response = await axios.put<Product>(`${API_BASE_URL}/${id}`, producto);
    return response.data;
  }
  static async eliminar(id: number): Promise<void> {
    await axios.delete(`${API_BASE_URL}/${id}`);
  }
}
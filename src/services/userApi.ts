// src/services/userApi.ts

import axios from 'axios';
import type { User } from '../interfaces/User';

const API_BASE_URL = 'http://localhost:8080/api/v1/usuarios';

export class UserApi {
  
  static async obtenerTodos(): Promise<User[]> {
    const response = await axios.get<User[]>(API_BASE_URL);
    return response.data;
  }

  static async obtenerPorId(id: number): Promise<User> {
    const response = await axios.get<User>(`${API_BASE_URL}/${id}`);
    return response.data;
  }

  static async crear(usuario: Omit<User, 'id'>): Promise<User> {
    const response = await axios.post<User>(API_BASE_URL, usuario);
    return response.data;
  }
  
  static async actualizar(id: number, usuario: Omit<User, 'id'>): Promise<User> {
    const response = await axios.put<User>(`${API_BASE_URL}/${id}`, usuario);
    return response.data;
  }
  static async eliminar(id: number): Promise<void> {
    await axios.delete(`${API_BASE_URL}/${id}`);
  }
}
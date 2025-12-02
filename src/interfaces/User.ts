

export interface User {
    id?: number;
    nombre: string;
    apellido: string;
    correo: string;
    password: string;
    fechaNacimiento: string;
    tipoUsuario: string;
    rut?: string;
    telefono?: string;
    direccion?: string;
}

export interface UserFormData {
    nombre: string;
    apellido: string;
    correo: string;
    password: string;
    fechaNacimiento: string;
    tipoUsuario: string;
    rut: string;
    telefono: string;
    direccion: string;
}

export type VistaUsuario = 'lista' | 'crear' | 'editar';

export const TIPOS_USUARIO: string[] = [
    'Admin',
    'Cliente'
];
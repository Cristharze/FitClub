import type {
    RolUsuario
} from "../services/authService";

export interface UsuarioApi {
    id: number;
    nombre: string;
    email: string;
    rol: RolUsuario;
    activo: boolean;
    socioId: number | null;
    instructorId: number | null;
}

export interface UsuarioCrearRequest {
    nombre: string;
    email: string;
    password: string;
    rol: RolUsuario;
    socioId?: number;
    instructorId?: number;
}

export interface UsuarioActualizarRequest {
    nombre: string;
    email: string;
    password: string | null;
    rol: RolUsuario;
    activo: boolean;
    socioId?: number;
    instructorId?: number;
}
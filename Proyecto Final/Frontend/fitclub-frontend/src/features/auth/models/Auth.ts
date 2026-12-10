

export type RolUsuario =
    | "ADMINISTRADOR"
    | "RECEPCION"
    | "INSTRUCTOR"
    | "SOCIO";

export interface LoginRequest {
    email: string;
    password: string;
}

export interface LoginResponse {
    token: string;
    tipo: string;
    usuarioId: number;
    nombre: string;
    email: string;
    rol: RolUsuario;
}

export interface UsuarioActual {
    id: number;
    nombre: string;
    email: string;
    rol: RolUsuario;
    socioId: number | null;
    instructorId: number | null;
}


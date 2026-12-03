import type { RolUsuario } from "../../auth/models/Auth";



export interface UsuarioCrearRequest {
    nombre: string;
    email: string;
    password: string;
    rol: RolUsuario;
    socioId?: number;
    instructorId?: number;
}


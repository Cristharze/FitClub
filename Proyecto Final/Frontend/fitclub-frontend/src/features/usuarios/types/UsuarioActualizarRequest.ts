import type { RolUsuario } from "../../auth/models/Auth";



export interface UsuarioActualizarRequest {
    nombre: string;
    email: string;
    password: string | null;
    rol: RolUsuario;
    activo: boolean;
    socioId?: number;
    instructorId?: number;
}


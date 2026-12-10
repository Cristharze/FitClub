

import type { RolUsuario } from "../../auth/models/Auth";

export interface UsuarioApi {
    id: number;
    nombre: string;
    email: string;
    rol: RolUsuario;
    activo: boolean;
    socioId: number | null;
    instructorId: number | null;
}




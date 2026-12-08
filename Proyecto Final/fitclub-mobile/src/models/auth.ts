export type Rol = 'ADMINISTRADOR' | 'RECEPCION' | 'INSTRUCTOR' | 'SOCIO';

/** Contrato de GET /api/auth/me. */
export type UsuarioActual = {
  id: number;
  nombre: string;
  email: string;
  rol: Rol;
  socioId: number | null;
  instructorId: number | null;
};

export type SesionGuardada = {
  token: string;
  usuario: UsuarioActual;
  servidor: string;
  cacheId: string;
};

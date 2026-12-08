import type { Rol } from './auth';

/** Respuesta de UsuarioResponseDTO: nunca contiene la contraseña. */
export type Usuario = {
  id: number;
  nombre: string;
  email: string;
  rol: Rol;
  activo: boolean;
  socioId: number | null;
  instructorId: number | null;
};

export type Instructor = { id: number; nombre: string; email: string };

export type UsuarioRequest = {
  nombre: string;
  email: string;
  password: string;
  rol: Rol;
  socioId: number | null;
  instructorId: number | null;
};

export type UsuarioActualizarRequest = Omit<UsuarioRequest, 'password'> & {
  password: string | null;
  activo: boolean;
};

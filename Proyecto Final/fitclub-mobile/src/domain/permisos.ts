import type { Rol } from '../models/auth';

export function puedeGestionar(rol?: Rol) {
  return rol === 'ADMINISTRADOR' || rol === 'RECEPCION';
}

export function puedeEliminar(rol?: Rol) {
  return rol === 'ADMINISTRADOR';
}

/** Refleja los permisos de SecurityConfig.java, no los sustituye. */
export function puedeAbrirSeccion(rol: Rol | undefined, seccion: string) {
  switch (seccion) {
    case '':
    case 'index':
      return !!rol;
    case 'usuarios':
      return rol === 'ADMINISTRADOR';
    case 'socios':
    case 'membresias':
    case 'offline':
    case 'fotos':
      return puedeGestionar(rol);
    case 'mis-membresias':
    case 'mis-reservas':
      return rol === 'SOCIO';
    case 'mis-horarios':
      return rol === 'INSTRUCTOR';
    default:
      return false;
  }
}

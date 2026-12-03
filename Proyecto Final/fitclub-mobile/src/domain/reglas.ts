import type { Membresia, Socio } from '../models/fitclub';

/** Dominio: reglas puras. No importan React, navegacion ni HTTP. */

/** El correo no se puede repetir (la base tiene UNIQUE). idPropio se ignora al editar. */
export function correoEnUso(socios: readonly Socio[], email: string, idPropio?: number): boolean {
  const buscado = email.trim().toLowerCase();
  return socios.some((s) => s.id !== idPropio && s.email.toLowerCase() === buscado);
}

export function socioExiste(socios: readonly Socio[], id: number): boolean {
  return socios.some((s) => s.id === id);
}

/** Lado N de la relacion 1:N. */
export function membresiasDe(socioId: number, membresias: readonly Membresia[]): Membresia[] {
  return membresias.filter((m) => m.socioId === socioId);
}

/** Un socio con membresias (en cualquier estado) no se puede borrar. */
export function puedeEliminarSocio(socioId: number, membresias: readonly Membresia[]): boolean {
  return membresiasDe(socioId, membresias).length === 0;
}

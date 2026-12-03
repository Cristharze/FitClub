/** Reglas puras: no dependen de React ni de Android. Repiten las del backend. */

export type SocioFormValue = { nombre: string; email: string; telefono: string };
export type SocioFormErrores = Partial<Record<keyof SocioFormValue, string>>;

export type MembresiaFormValue = {
  socioId: number | null;
  planId: number | null;
  fechaInicio: string;
};
export type MembresiaFormErrores = Partial<Record<keyof MembresiaFormValue, string>>;

/** Limpia los textos sin modificar el objeto original. */
export function normalizarSocio(valor: SocioFormValue): SocioFormValue {
  return {
    nombre: valor.nombre.trim(),
    email: valor.email.trim().toLowerCase(),
    telefono: valor.telefono.trim(),
  };
}

export function validarSocio(entrada: SocioFormValue): SocioFormErrores {
  const { nombre, email, telefono } = normalizarSocio(entrada);
  const errores: SocioFormErrores = {};
  if (nombre.length === 0) {
    errores.nombre = 'El nombre es obligatorio.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errores.email = 'Escribe un correo con formato nombre@dominio.com.';
  }
  if (!/^\d{7,10}$/.test(telefono)) {
    errores.telefono = 'El telefono debe tener entre 7 y 10 digitos.';
  }
  return errores;
}

/** Acepta solo AAAA-MM-DD que exista en el calendario (2026-02-30 no existe). */
export function esFechaValida(texto: string): boolean {
  const partes = /^(\d{4})-(\d{2})-(\d{2})$/.exec(texto);
  if (!partes) return false;
  const [, anio, mes, dia] = partes.map(Number);
  const fecha = new Date(Date.UTC(anio, mes - 1, dia));
  return (
    fecha.getUTCFullYear() === anio &&
    fecha.getUTCMonth() === mes - 1 &&
    fecha.getUTCDate() === dia
  );
}

export function validarMembresia(
  entrada: MembresiaFormValue,
  idsSocios: readonly number[],
  idsPlanes: readonly number[],
): MembresiaFormErrores {
  const errores: MembresiaFormErrores = {};
  if (entrada.socioId === null || !idsSocios.includes(entrada.socioId)) {
    errores.socioId = 'Selecciona un socio de la lista.';
  }
  if (entrada.planId === null || !idsPlanes.includes(entrada.planId)) {
    errores.planId = 'Selecciona un plan de la lista.';
  }
  if (!esFechaValida(entrada.fechaInicio.trim())) {
    errores.fechaInicio = 'Escribe una fecha real con formato AAAA-MM-DD.';
  }
  return errores;
}

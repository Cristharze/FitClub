import type { SocioFormValue } from './validaciones';

export type Decision = 'ENVIAR' | 'YA_APLICADO' | 'CONFLICTO';

const iguales = (a: SocioFormValue, b: SocioFormValue) =>
  a.nombre === b.nombre &&
  a.email.toLowerCase() === b.email.toLowerCase() &&
  a.telefono === b.telefono;

/**
 * El backend no maneja version, asi que se compara:
 * base = como estaba el socio cuando se edito sin conexion.
 */
export function decidirEnvio(
  base: SocioFormValue,
  cambio: SocioFormValue,
  servidor: SocioFormValue,
): Decision {
  if (iguales(servidor, cambio)) return 'YA_APLICADO';
  return iguales(servidor, base) ? 'ENVIAR' : 'CONFLICTO';
}

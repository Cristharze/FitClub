import type { Rol } from '../models/auth';
import type { Usuario, UsuarioRequest, UsuarioActualizarRequest } from '../models/usuario';

export type UsuarioFormValue = UsuarioRequest & { activo: boolean };
export type UsuarioFormErrores = Partial<Record<keyof UsuarioFormValue, string>>;

export const ROLES: readonly Rol[] = ['ADMINISTRADOR', 'RECEPCION', 'INSTRUCTOR', 'SOCIO'];

export const USUARIO_VACIO: UsuarioFormValue = {
  nombre: '', email: '', password: '', rol: 'SOCIO', activo: true,
  socioId: null, instructorId: null,
};

export function datosDeUsuario(usuario: Usuario): UsuarioFormValue {
  return {
    nombre: usuario.nombre, email: usuario.email, password: '', rol: usuario.rol,
    activo: usuario.activo, socioId: usuario.socioId, instructorId: usuario.instructorId,
  };
}

/** Al cambiar de rol, se descarta la referencia del perfil anterior. */
export function cambiarRol(form: UsuarioFormValue, rol: Rol): UsuarioFormValue {
  if (form.rol === rol) return form;
  return { ...form, rol, socioId: null, instructorId: null };
}

export function validarUsuario(
  form: UsuarioFormValue,
  idsSocios: readonly number[],
  idsInstructores: readonly number[],
  editando: boolean,
): UsuarioFormErrores {
  const errores: UsuarioFormErrores = {};
  if (!form.nombre.trim()) errores.nombre = 'El nombre es obligatorio.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errores.email = 'Escribe un correo valido.';
  }
  if ((!editando || form.password !== '') &&
      (form.password.length < 8 || !form.password.trim())) {
    errores.password = 'La contraseña debe tener al menos 8 caracteres.';
  }
  if (!ROLES.includes(form.rol)) errores.rol = 'Selecciona un rol valido.';
  if (form.rol === 'SOCIO' && !idsSocios.includes(form.socioId ?? -1)) {
    errores.socioId = 'Selecciona un socio existente.';
  }
  if (form.rol === 'INSTRUCTOR' && !idsInstructores.includes(form.instructorId ?? -1)) {
    errores.instructorId = 'Selecciona un instructor existente.';
  }
  return errores;
}

export function aUsuarioRequest(form: UsuarioFormValue): UsuarioRequest {
  return {
    nombre: form.nombre.trim(),
    email: form.email.trim().toLowerCase(),
    password: form.password,
    rol: form.rol,
    socioId: form.rol === 'SOCIO' ? form.socioId : null,
    instructorId: form.rol === 'INSTRUCTOR' ? form.instructorId : null,
  };
}

export function aUsuarioActualizarRequest(form: UsuarioFormValue): UsuarioActualizarRequest {
  return {
    ...aUsuarioRequest(form),
    password: form.password === '' ? null : form.password,
    activo: form.activo,
  };
}

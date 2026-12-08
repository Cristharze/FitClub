import { describe, expect, it } from 'vitest';
import { puedeAbrirSeccion } from '../src/domain/permisos';
import {
  USUARIO_VACIO, aUsuarioActualizarRequest, aUsuarioRequest, cambiarRol,
  datosDeUsuario, validarUsuario, type UsuarioFormValue,
} from '../src/domain/usuarios';

const valido: UsuarioFormValue = {
  ...USUARIO_VACIO, nombre: 'Ana', email: 'ana@ejemplo.test', password: 'Prueba123', socioId: 3,
};

describe('Usuarios', () => {
  it('solo permite administrar usuarios al administrador', () => {
    expect(puedeAbrirSeccion('ADMINISTRADOR', 'usuarios')).toBe(true);
    expect(puedeAbrirSeccion('RECEPCION', 'usuarios')).toBe(false);
    expect(puedeAbrirSeccion('SOCIO', 'usuarios')).toBe(false);
    expect(puedeAbrirSeccion('INSTRUCTOR', 'usuarios')).toBe(false);
    expect(puedeAbrirSeccion(undefined, 'usuarios')).toBe(false);
  });
  it('acepta una cuenta de socio valida', () => {
    expect(validarUsuario(valido, [3], [], false)).toEqual({});
  });
  it('rechaza contraseña corta o vacia al crear', () => {
    expect(validarUsuario({ ...valido, password: '123' }, [3], [], false).password).toBeTruthy();
    expect(validarUsuario({ ...valido, password: '' }, [3], [], false).password).toBeTruthy();
  });
  it('exige que exista el perfil correspondiente', () => {
    expect(validarUsuario(valido, [], [], false).socioId).toBeTruthy();
    const instructor = cambiarRol(valido, 'INSTRUCTOR');
    expect(validarUsuario(instructor, [3], [4], false).instructorId).toBeTruthy();
    expect(validarUsuario({ ...instructor, instructorId: 4 }, [3], [4], false)).toEqual({});
  });
  it('limpia referencias al cambiar rol sin mutar el formulario', () => {
    expect(cambiarRol(valido, 'RECEPCION').socioId).toBe(null);
    expect(valido.socioId).toBe(3);
  });
  it('el POST no manda activo ni perfil incompatible', () => {
    const payload = aUsuarioRequest({ ...valido, rol: 'ADMINISTRADOR' });
    expect(payload.socioId).toBe(null);
    expect(payload.instructorId).toBe(null);
    expect('activo' in payload).toBe(false);
  });
  it('el PUT sin contraseña conserva la anterior y permite reactivar', () => {
    const form = { ...valido, password: '', activo: true };
    expect(validarUsuario(form, [3], [], true)).toEqual({});
    expect(aUsuarioActualizarRequest(form).password).toBe(null);
    expect(aUsuarioActualizarRequest(form).activo).toBe(true);
  });
  it('el PUT incluye la nueva contraseña si fue escrita', () => {
    expect(aUsuarioActualizarRequest(valido).password).toBe('Prueba123');
  });
  it('precarga la cuenta sin contraseña ni id en el formulario', () => {
    const form = datosDeUsuario({ ...aUsuarioRequest(valido), id: 10, activo: true });
    expect(form.password).toBe('');
    expect('id' in form).toBe(false);
    expect(form.socioId).toBe(3);
  });
});

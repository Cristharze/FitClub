import { describe, expect, it } from 'vitest';
import { normalizarUrlServidor } from '../src/domain/servidor';
import { puedeAbrirSeccion, puedeEliminar, puedeGestionar } from '../src/domain/permisos';

describe('Configuracion del servidor', () => {
  it('acepta IP de la computadora sin puerto', () => {
    expect(normalizarUrlServidor('192.168.1.11')).toBe('http://192.168.1.11:8080/api');
  });
  it('conserva la URL del emulador', () => {
    expect(normalizarUrlServidor('http://10.0.2.2:8080/api/')).toBe('http://10.0.2.2:8080/api');
  });
  it('respeta HTTPS', () => {
    expect(normalizarUrlServidor('https://fitclub.example')).toBe('https://fitclub.example/api');
  });
  it('rechaza URLs de recursos y credenciales', () => {
    expect(() => normalizarUrlServidor('http://localhost:8080/api/socios')).toThrow();
    expect(() => normalizarUrlServidor('http://a:b@localhost')).toThrow();
  });
  it('rechaza entradas invalidas', () => {
    expect(() => normalizarUrlServidor('')).toThrow();
    expect(() => normalizarUrlServidor('ftp://localhost')).toThrow();
    expect(() => normalizarUrlServidor('http://999.1.1.1')).toThrow();
  });
});

describe('Permisos de la interfaz', () => {
  it('administrador y recepcion pueden gestionar', () => {
    expect(puedeGestionar('ADMINISTRADOR')).toBe(true);
    expect(puedeGestionar('RECEPCION')).toBe(true);
    expect(puedeGestionar('SOCIO')).toBe(false);
  });
  it('solo administrador puede eliminar', () => {
    expect(puedeEliminar('ADMINISTRADOR')).toBe(true);
    expect(puedeEliminar('RECEPCION')).toBe(false);
  });
  it('socio solo entra en consultas propias', () => {
    expect(puedeAbrirSeccion('SOCIO', 'mis-membresias')).toBe(true);
    expect(puedeAbrirSeccion('SOCIO', 'mis-reservas')).toBe(true);
    expect(puedeAbrirSeccion('SOCIO', 'socios')).toBe(false);
    expect(puedeAbrirSeccion('SOCIO', 'offline')).toBe(false);
  });
  it('instructor solo entra en sus horarios', () => {
    expect(puedeAbrirSeccion('INSTRUCTOR', 'mis-horarios')).toBe(true);
    expect(puedeAbrirSeccion('INSTRUCTOR', 'membresias')).toBe(false);
  });
  it('sin rol no entra en rutas privadas', () => {
    expect(puedeAbrirSeccion(undefined, 'socios')).toBe(false);
    expect(puedeAbrirSeccion(undefined, '')).toBe(false);
  });
});

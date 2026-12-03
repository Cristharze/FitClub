import { describe, expect, it } from 'vitest';
import { revisarFoto, MAXIMO_BYTES } from '../src/domain/fotos';
import { esFechaValida, normalizarSocio, validarMembresia, validarSocio } from '../src/domain/validaciones';
import { leerIdPositivo } from '../src/utils/routeParams';

const SOCIO = { nombre: 'Ana Rojas', email: 'ana@ejemplo.test', telefono: '70011111' };
const MEMBRESIA = { socioId: 1, planId: 1, fechaInicio: '2026-12-01' };

describe('Formulario de socio', () => {
  it('quita espacios y pasa el correo a minusculas', () => {
    const limpio = normalizarSocio({ nombre: ' Ana ', email: ' ANA@Ejemplo.Test ', telefono: ' 70011111 ' });
    expect(limpio).toEqual({ nombre: 'Ana', email: 'ana@ejemplo.test', telefono: '70011111' });
  });
  it('acepta un socio correcto', () => expect(validarSocio(SOCIO)).toEqual({}));
  it('exige nombre', () => expect(validarSocio({ ...SOCIO, nombre: '   ' }).nombre).toBeTruthy());
  it('rechaza correo sin formato', () =>
    expect(validarSocio({ ...SOCIO, email: 'no-es-correo' }).email).toBeTruthy());
  it('rechaza telefono de 6 digitos', () =>
    expect(validarSocio({ ...SOCIO, telefono: '123456' }).telefono).toBeTruthy());
});

describe('Formulario de membresia', () => {
  it('acepta datos correctos', () => expect(validarMembresia(MEMBRESIA, [1], [1])).toEqual({}));
  it('rechaza un socio que no existe', () =>
    expect(validarMembresia({ ...MEMBRESIA, socioId: 999 }, [1], [1]).socioId).toBeTruthy());
  it('rechaza una fecha imposible', () => expect(esFechaValida('2026-02-30')).toBe(false));
});

describe('Id de la ruta y foto', () => {
  it('solo acepta enteros positivos', () => {
    expect(leerIdPositivo('7')).toBe(7);
    expect(leerIdPositivo('abc')).toBeNull();
    expect(leerIdPositivo('0')).toBeNull();
  });
  it('rechaza fotos de mas de 4 MB', () => {
    const revision = revisarFoto({ uri: 'a.jpg', mimeType: 'image/jpeg', fileSize: MAXIMO_BYTES + 1 });
    expect('error' in revision).toBe(true);
  });
  it('rechaza formatos distintos de JPEG y PNG', () => {
    expect('error' in revisarFoto({ uri: 'a.gif', mimeType: 'image/gif' })).toBe(true);
  });
});

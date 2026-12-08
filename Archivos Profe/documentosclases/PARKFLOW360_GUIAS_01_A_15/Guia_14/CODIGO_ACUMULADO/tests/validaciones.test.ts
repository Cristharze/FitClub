import { describe, expect, it } from 'vitest';
import { normalizarPlaca, validarCliente, validarVehiculo } from '../src/domain/validaciones';
describe('Reglas del dominio', () => {
  it('quita espacios y convierte placas a mayúsculas', () => {
    expect(normalizarPlaca(' scz-1234 ')).toBe('SCZ-1234');
  });
  it('rechaza placa sin guion', () => {
    expect(validarVehiculo({ clienteId: 1, placa: 'SCZ1234', marca: 'Kia', modelo: 'Rio' }, [1]).placa).toBeTruthy();
  });
  it('rechaza dueño que no existe', () => {
    expect(validarVehiculo({ clienteId: 999, placa: 'SCZ-1234', marca: 'Kia', modelo: 'Rio' }, [1]).clienteId).toBeTruthy();
  });
  it('acepta formulario correcto', () => {
    expect(validarVehiculo({ clienteId: 1, placa: 'scz-1234', marca: 'Kia', modelo: 'Rio' }, [1])).toEqual({});
  });
  it('rechaza nombre insuficiente', () => {
    expect(validarCliente({ nombre: 'Al', correo: 'al@ejemplo.com', activo: true }).nombre).toBeTruthy();
  });
  it('rechaza correo inválido', () => {
    expect(validarCliente({ nombre: 'Alicia', correo: 'no-es-correo', activo: true }).correo).toBeTruthy();
  });
  it('acepta cliente correcto', () => {
    expect(validarCliente({ nombre: 'Ana Perez', correo: 'ana@ejemplo.com', activo: true })).toEqual({});
  });
});

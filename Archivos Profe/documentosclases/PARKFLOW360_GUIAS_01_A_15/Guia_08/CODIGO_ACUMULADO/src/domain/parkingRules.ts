import type { Cliente, Vehiculo } from '../models/parking';
/** Dominio: reglas independientes de React, pantallas y HTTP. */
export function puedeEliminarCliente(clienteId: number, vehiculos: readonly Vehiculo[]): boolean {
  return !vehiculos.some(v => v.clienteId === clienteId);
}
export function placaOcupada(placa: string, vehiculos: readonly Vehiculo[], exceptoId?: number): boolean {
  return vehiculos.some(v => v.placa === placa && v.id !== exceptoId);
}
export function clienteExiste(id: number, clientes: readonly Cliente[]): boolean {
  return clientes.some(c => c.id === id);
}
export function vehiculosDe(clienteId: number, vehiculos: readonly Vehiculo[]): Vehiculo[] {
  return vehiculos.filter(v => v.clienteId === clienteId);
}

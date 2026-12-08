import type { Cliente, Vehiculo } from '../models/parking';

// Datos inventados para practicar; NO vienen de PostgreSQL.
export const CLIENTES: readonly Cliente[] = [
  { id: 1, nombre: 'Ana Rojas', correo: 'ana@ejemplo.test', activo: true },
  { id: 2, nombre: 'Luis Perez', correo: 'luis@ejemplo.test', activo: true },
  { id: 3, nombre: 'Marta Gomez', correo: 'marta@ejemplo.test', activo: false },
  { id: 4, nombre: 'Diego Ruiz', correo: 'diego@ejemplo.test', activo: true },
];

export const VEHICULOS: readonly Vehiculo[] = [
  { id: 101, clienteId: 1, placa: 'SCZ-1234', marca: 'Toyota', modelo: 'Corolla' },
  { id: 102, clienteId: 1, placa: 'SCZ-5678', marca: 'Suzuki', modelo: 'Swift' },
  { id: 103, clienteId: 2, placa: 'SCZ-9012', marca: 'Kia', modelo: 'Rio' },
  { id: 104, clienteId: 3, placa: 'SCZ-3456', marca: 'Nissan', modelo: 'Versa' },
  { id: 105, clienteId: 3, placa: 'SCZ-7890', marca: 'Hyundai', modelo: 'Accent' },
];

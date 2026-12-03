import type { Membresia, Plan, Socio } from '../models/fitclub';

// Datos inventados para practicar; NO vienen de PostgreSQL.
export const SOCIOS: readonly Socio[] = [
  { id: 1, nombre: 'Ana Rojas', email: 'ana@ejemplo.test', telefono: '70011111', fechaRegistro: '2026-01-02' },
  { id: 2, nombre: 'Luis Perez', email: 'luis@ejemplo.test', telefono: '70022222', fechaRegistro: '2026-02-10' },
  { id: 3, nombre: 'Marta Gomez', email: 'marta@ejemplo.test', telefono: '70033333', fechaRegistro: '2026-03-01' },
  { id: 4, nombre: 'Diego Ruiz', email: 'diego@ejemplo.test', telefono: '70044444', fechaRegistro: '2026-05-20' },
];

export const PLANES: readonly Plan[] = [
  { id: 1, nombre: 'Mensual', duracionDias: 30 },
  { id: 2, nombre: 'Trimestral', duracionDias: 90 },
  { id: 3, nombre: 'Anual', duracionDias: 365 },
];

export const MEMBRESIAS: readonly Membresia[] = [
  { id: 101, socioId: 1, planId: 1, fechaInicio: '2026-01-05', fechaFin: '2026-02-04', estado: 'VENCIDA' },
  { id: 102, socioId: 1, planId: 3, fechaInicio: '2026-06-01', fechaFin: '2027-06-01', estado: 'ACTIVA' },
  { id: 103, socioId: 2, planId: 1, fechaInicio: '2026-11-15', fechaFin: '2026-12-15', estado: 'ACTIVA' },
  { id: 104, socioId: 3, planId: 2, fechaInicio: '2026-10-01', fechaFin: '2026-12-30', estado: 'SUSPENDIDA' },
  { id: 105, socioId: 3, planId: 1, fechaInicio: '2026-03-01', fechaFin: '2026-03-31', estado: 'CANCELADA' },
];

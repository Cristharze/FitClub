import type { Membresia, Socio } from '../models/fitclub';

// Datos inventados para practicar; NO vienen de PostgreSQL.
export const SOCIOS: readonly Socio[] = [
  { id: 1, nombre: 'Ana Rojas', email: 'ana@ejemplo.test' },
  { id: 2, nombre: 'Luis Perez', email: 'luis@ejemplo.test' },
  { id: 3, nombre: 'Marta Gomez', email: 'marta@ejemplo.test' },
  { id: 4, nombre: 'Diego Ruiz', email: 'diego@ejemplo.test' },
];

export const MEMBRESIAS: readonly Membresia[] = [
  { id: 101, socioId: 1, plan: 'Mensual', fechaInicio: '2026-01-05', fechaFin: '2026-02-04', estado: 'VENCIDA' },
  { id: 102, socioId: 1, plan: 'Anual', fechaInicio: '2026-06-01', fechaFin: '2027-05-31', estado: 'ACTIVA' },
  { id: 103, socioId: 2, plan: 'Mensual', fechaInicio: '2026-10-01', fechaFin: '2026-10-31', estado: 'ACTIVA' },
  { id: 104, socioId: 3, plan: 'Trimestral', fechaInicio: '2026-07-01', fechaFin: '2026-09-30', estado: 'SUSPENDIDA' },
  { id: 105, socioId: 3, plan: 'Mensual', fechaInicio: '2026-03-01', fechaFin: '2026-03-31', estado: 'CANCELADA' },
];

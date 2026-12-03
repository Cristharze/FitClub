import type { EstadoMembresia, Membresia, Plan } from '../models/fitclub';
import { sumarDias } from './fechas';
import type { MembresiaFormValue } from './validaciones';

export function nombreDePlan(planId: number, planes: readonly Plan[]): string {
  return planes.find((p) => p.id === planId)?.nombre ?? 'desconocido';
}

/** Igual que el backend: una membresia VENCIDA o CANCELADA ya no cambia. */
export function sePuedeModificar(membresia: Membresia): boolean {
  return membresia.estado === 'ACTIVA' || membresia.estado === 'SUSPENDIDA';
}

/** La fecha de fin se calcula con la duracion del plan; nadie la escribe. */
export function construirMembresia(
  id: number,
  valor: MembresiaFormValue,
  planes: readonly Plan[],
  estado: EstadoMembresia = 'ACTIVA',
): Membresia | null {
  const plan = planes.find((p) => p.id === valor.planId);
  if (!plan || valor.socioId === null) return null;
  return {
    id,
    socioId: valor.socioId,
    planId: plan.id,
    fechaInicio: valor.fechaInicio,
    fechaFin: sumarDias(valor.fechaInicio, plan.duracionDias),
    estado,
  };
}

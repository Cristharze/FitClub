import type { MembresiaFormValue } from '../../domain/validaciones';
import type { Membresia } from '../../models/fitclub';
import { apiRequest, jsonBody } from './apiClient';

/** MembresiaRequestDTO: la fecha de fin y el estado los pone el backend. */
export type MembresiaPayload = { socioId: number; planId: number; fechaInicio: string };

export function aPayload({ socioId, planId, fechaInicio }: MembresiaFormValue): MembresiaPayload {
  if (socioId === null || planId === null) throw new Error('Faltan el socio o el plan.');
  return { socioId, planId, fechaInicio };
}

export const membresiasApi = {
  mias: () => apiRequest<Membresia[]>('/membresias/mias'),
  listar: (socioId?: number) =>
    apiRequest<Membresia[]>(socioId === undefined ? '/membresias' : `/membresias?socioId=${socioId}`),
  obtener: (id: number) => apiRequest<Membresia>(`/membresias/${id}`),
  crear: (valor: MembresiaPayload) =>
    apiRequest<Membresia>('/membresias', { method: 'POST', ...jsonBody(valor) }),
  editar: (id: number, valor: MembresiaPayload) =>
    apiRequest<Membresia>(`/membresias/${id}`, { method: 'PUT', ...jsonBody(valor) }),
  /** DELETE es logico: la membresia queda CANCELADA. */
  cancelar: (id: number) => apiRequest<void>(`/membresias/${id}`, { method: 'DELETE' }),
};

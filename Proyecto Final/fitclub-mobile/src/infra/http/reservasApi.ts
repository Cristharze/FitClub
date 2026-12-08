import { apiRequest } from './apiClient';

export type Reserva = {
  id: number;
  horarioClaseId: number;
  fechaReserva: string;
  estado: string;
};

export const reservasApi = {
  mias: () => apiRequest<Reserva[]>('/reservas/mias'),
};

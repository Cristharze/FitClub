import { apiRequest } from './apiClient';

export type Horario = {
  id: number;
  claseId: number;
  instructorId: number;
  fecha: string;
  horaInicio: string;
  horaFin: string;
};

export const horariosApi = {
  mios: (fecha: string) =>
    apiRequest<Horario[]>(`/horarios/mios?fecha=${encodeURIComponent(fecha)}`),
};

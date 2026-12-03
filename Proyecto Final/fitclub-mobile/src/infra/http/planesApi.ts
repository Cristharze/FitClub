import type { Plan } from '../../models/fitclub';
import { apiRequest } from './apiClient';

/** PlanResponseDTO: trae mas campos de los que usa la app. */
type PlanDto = {
  id: number;
  nombre: string;
  descripcion: string | null;
  precio: number;
  duracionDias: number;
};

/** Adaptador DTO -> modelo. */
const aPlan = ({ id, nombre, duracionDias }: PlanDto): Plan => ({ id, nombre, duracionDias });

export const planesApi = {
  listar: async () => (await apiRequest<PlanDto[]>('/planes')).map(aPlan),
};

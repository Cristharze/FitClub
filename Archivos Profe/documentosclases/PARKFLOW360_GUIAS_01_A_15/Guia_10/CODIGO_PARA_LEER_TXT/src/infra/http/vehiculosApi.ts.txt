import { apiRequest, jsonBody } from './apiClient';
import type { VehiculoFormValue } from '../../domain/validaciones';
export type VehiculoDto = Omit<VehiculoFormValue, 'clienteId'> & { id: number; clienteId: number; version: number };
export type VehiculoPayload = Omit<VehiculoDto, 'id' | 'version'>;
export const vehiculosApi = {
  listar: (clienteId?: number) => apiRequest<VehiculoDto[]>(`/vehiculos${clienteId ? `?clienteId=${clienteId}` : ''}`),
  obtener: (id: number) => apiRequest<VehiculoDto>(`/vehiculos/${id}`),
  crear: (valor: VehiculoPayload) => apiRequest<VehiculoDto>('/vehiculos', { method: 'POST', ...jsonBody(valor) }),
  editar: (id: number, valor: VehiculoPayload, version: number) =>
    apiRequest<VehiculoDto>(`/vehiculos/${id}`, { method: 'PUT', ...jsonBody({ ...valor, version }) }),
  eliminar: (id: number) => apiRequest<void>(`/vehiculos/${id}`, { method: 'DELETE' }),
};

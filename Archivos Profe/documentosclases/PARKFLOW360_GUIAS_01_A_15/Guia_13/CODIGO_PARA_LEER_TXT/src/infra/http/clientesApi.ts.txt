import { apiRequest, jsonBody } from './apiClient';
import type { ClienteFormValue } from '../../domain/validaciones';
/** DTO remoto: el backend devuelve version para controlar cambios simultáneos. */
export type ClienteDto = ClienteFormValue & { id: number; version: number };
export const clientesApi = {
  listar: () => apiRequest<ClienteDto[]>('/clientes'),
  obtener: (id: number) => apiRequest<ClienteDto>(`/clientes/${id}`),
  crear: (valor: ClienteFormValue) => apiRequest<ClienteDto>('/clientes', { method: 'POST', ...jsonBody(valor) }),
  editar: (id: number, valor: ClienteFormValue, version: number) =>
    apiRequest<ClienteDto>(`/clientes/${id}`, { method: 'PUT', ...jsonBody({ ...valor, version }) }),
  eliminar: (id: number) => apiRequest<void>(`/clientes/${id}`, { method: 'DELETE' }),
};

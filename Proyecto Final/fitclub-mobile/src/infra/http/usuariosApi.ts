import type { Usuario, UsuarioRequest, UsuarioActualizarRequest } from '../../models/usuario';
import { apiRequest, jsonBody } from './apiClient';

export const usuariosApi = {
  listar: () => apiRequest<Usuario[]>('/usuarios'),
  obtener: (id: number) => apiRequest<Usuario>(`/usuarios/${id}`),
  crear: (valor: UsuarioRequest) =>
    apiRequest<Usuario>('/usuarios', { method: 'POST', ...jsonBody(valor) }),
  editar: (id: number, valor: UsuarioActualizarRequest) =>
    apiRequest<Usuario>(`/usuarios/${id}`, { method: 'PUT', ...jsonBody(valor) }),
  desactivar: (id: number) => apiRequest<void>(`/usuarios/${id}`, { method: 'DELETE' }),
};

import type { SocioFormValue } from '../../domain/validaciones';
import type { Socio } from '../../models/fitclub';
import { apiRequest, jsonBody } from './apiClient';

/** PaginaResponseDTO del backend. */
type PaginaDto<T> = { contenido: T[]; totalPaginas: number };

export const sociosApi = {
  /** GET /api/socios llega paginado: se recorren las paginas (100 es el maximo). */
  async listar(): Promise<Socio[]> {
    const todos: Socio[] = [];
    let pagina = 0;
    let totalPaginas = 1;
    do {
      const respuesta = await apiRequest<PaginaDto<Socio>>(`/socios?pagina=${pagina}&tamanio=100`);
      todos.push(...respuesta.contenido);
      totalPaginas = respuesta.totalPaginas;
      pagina += 1;
    } while (pagina < totalPaginas);
    return todos;
  },
  obtener: (id: number) => apiRequest<Socio>(`/socios/${id}`),
  crear: (valor: SocioFormValue) =>
    apiRequest<Socio>('/socios', { method: 'POST', ...jsonBody(valor) }),
  editar: (id: number, valor: SocioFormValue) =>
    apiRequest<Socio>(`/socios/${id}`, { method: 'PUT', ...jsonBody(valor) }),
  eliminar: (id: number) => apiRequest<void>(`/socios/${id}`, { method: 'DELETE' }),
};

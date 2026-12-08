import type { Instructor } from '../../models/usuario';
import { apiRequest } from './apiClient';

type PaginaDto = { contenido: Instructor[]; totalPaginas: number };

export const instructoresApi = {
  async listar(): Promise<Instructor[]> {
    const todos: Instructor[] = [];
    let pagina = 0;
    let totalPaginas = 1;
    do {
      const respuesta = await apiRequest<PaginaDto>(`/instructores?pagina=${pagina}&tamanio=100`);
      todos.push(...respuesta.contenido);
      totalPaginas = respuesta.totalPaginas;
      pagina += 1;
    } while (pagina < totalPaginas);
    return todos;
  },
};

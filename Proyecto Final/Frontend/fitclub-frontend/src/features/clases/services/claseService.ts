import type { ClaseRequest } from "../types/ClaseRequest";
import { apiClient } from "../../../api/apiClient";

import type { ClaseApi } from "../models/Clase";
import type { PaginaResponse } from "../../../shared/types/PaginaResponse";



export const claseService = {
    listar(
        pagina = 0,
        tamanio = 100,
        signal?: AbortSignal
    ): Promise<PaginaResponse<ClaseApi>> {
        return apiClient.get<PaginaResponse<ClaseApi>>(
            `/clases?pagina=${pagina}&tamanio=${tamanio}`,
            signal
        );
    },

    buscarPorId(
        id: number,
        signal?: AbortSignal
    ): Promise<ClaseApi> {
        return apiClient.get<ClaseApi>(
            `/clases/${id}`,
            signal
        );
    },

    crear(
        datos: ClaseRequest
    ): Promise<ClaseApi> {
        return apiClient.post<ClaseApi>(
            "/clases",
            datos
        );
    },

    actualizar(
        id: number,
        datos: ClaseRequest
    ): Promise<ClaseApi> {
        return apiClient.put<ClaseApi>(
            `/clases/${id}`,
            datos
        );
    },

    eliminar(
        id: number
    ): Promise<void> {
        return apiClient.delete<void>(
            `/clases/${id}`
        );
    }

};
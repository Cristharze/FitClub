import type { InstructorRequest } from "../types/InstructorRequest";
import { apiClient } from "../../../api/apiClient";

import type { InstructorApi } from "../models/Instructor";
import type { PaginaResponse } from "../../../shared/types/PaginaResponse";



export const instructorService = {
    listar(
        pagina = 0,
        tamanio = 100,
        signal?: AbortSignal
    ): Promise<PaginaResponse<InstructorApi>> {
        return apiClient.get<PaginaResponse<InstructorApi>>(
            `/instructores?pagina=${pagina}&tamanio=${tamanio}`,
            signal
        );
    },

    buscarPorId(
        id: number,
        signal?: AbortSignal
    ): Promise<InstructorApi> {
        return apiClient.get<InstructorApi>(
            `/instructores/${id}`,
            signal
        );
    },

    crear(
        datos: InstructorRequest
    ): Promise<InstructorApi> {
        return apiClient.post<InstructorApi>(
            "/instructores",
            datos
        );
    },

    actualizar(
        id: number,
        datos: InstructorRequest
    ): Promise<InstructorApi> {
        return apiClient.put<InstructorApi>(
            `/instructores/${id}`,
            datos
        );
    },

    eliminar(
        id: number
    ): Promise<void> {
        return apiClient.delete<void>(
            `/instructores/${id}`
        );
    }

};
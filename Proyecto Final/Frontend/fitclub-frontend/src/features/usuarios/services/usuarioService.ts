import {
    apiClient
} from "../../../api/apiClient";

import type { UsuarioActualizarRequest } from "../types/UsuarioActualizarRequest";
import type { UsuarioApi } from "../models/Usuario";
import type { UsuarioCrearRequest } from "../types/UsuarioCrearRequest";

export const usuarioService = {

    listar(
        signal?: AbortSignal
    ): Promise<UsuarioApi[]> {

        return apiClient.get<UsuarioApi[]>(
            "/usuarios",
            signal
        );
    },

    buscarPorId(
        id: number,
        signal?: AbortSignal
    ): Promise<UsuarioApi> {

        return apiClient.get<UsuarioApi>(
            `/usuarios/${id}`,
            signal
        );
    },

    crear(
        datos: UsuarioCrearRequest
    ): Promise<UsuarioApi> {

        return apiClient.post<UsuarioApi>(
            "/usuarios",
            datos
        );
    },

    actualizar(
        id: number,
        datos: UsuarioActualizarRequest
    ): Promise<UsuarioApi> {

        return apiClient.put<UsuarioApi>(
            `/usuarios/${id}`,
            datos
        );
    },

    eliminar(
        id: number
    ): Promise<void> {

        return apiClient.delete<void>(
            `/usuarios/${id}`
        );
    }

};
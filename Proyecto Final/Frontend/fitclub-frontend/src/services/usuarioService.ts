import {
    apiClient
} from "./apiClient";

import type {
    UsuarioActualizarRequest,
    UsuarioApi,
    UsuarioCrearRequest
} from "../models/Usuario";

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
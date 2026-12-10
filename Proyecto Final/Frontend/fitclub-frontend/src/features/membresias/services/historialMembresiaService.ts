import {
    apiClient
} from "../../../api/apiClient";

import type { HistorialMembresiaApi } from "../models/HistorialMembresia";

export const historialMembresiaService = {

    listar(
        signal?: AbortSignal
    ): Promise<HistorialMembresiaApi[]> {

        return apiClient.get<
            HistorialMembresiaApi[]
        >(
            "/historial-membresias",
            signal
        );
    },

    buscarPorId(
        id: number,
        signal?: AbortSignal
    ): Promise<HistorialMembresiaApi> {

        return apiClient.get<
            HistorialMembresiaApi
        >(
            `/historial-membresias/${id}`,
            signal
        );
    }

};
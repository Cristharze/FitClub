import {
    apiClient
} from "./apiClient";

import type {
    ReporteOcupacionApi,
    ReporteOcupacionClaseApi
} from "../models/ApiModels";

export const reporteService = {

    obtenerOcupacionPorHorario(
        horarioId: number,
        signal?: AbortSignal
    ): Promise<ReporteOcupacionApi> {

        return apiClient.get<ReporteOcupacionApi>(
            `/reportes/ocupacion/horario/${horarioId}`,
            signal
        );
    },

    obtenerOcupacionPorClase(
        claseId: number,
        signal?: AbortSignal
    ): Promise<ReporteOcupacionClaseApi> {

        return apiClient.get<ReporteOcupacionClaseApi>(
            `/reportes/ocupacion/clase/${claseId}`,
            signal
        );
    }

};
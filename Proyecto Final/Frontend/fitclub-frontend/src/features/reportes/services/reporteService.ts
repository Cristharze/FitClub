import {
    apiClient
} from "../../../api/apiClient";

import type { ReporteOcupacionApi } from "../models/ReporteOcupacion";
import type { ReporteOcupacionClaseApi } from "../models/ReporteOcupacionClase";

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
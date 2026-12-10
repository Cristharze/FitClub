

export interface ReporteOcupacionApi {
    horarioId: number;
    claseId: number;
    clase: string;
    cupoMaximo: number;
    reservasActivas: number;
    cuposDisponibles: number;
    porcentajeOcupacion: number;
}


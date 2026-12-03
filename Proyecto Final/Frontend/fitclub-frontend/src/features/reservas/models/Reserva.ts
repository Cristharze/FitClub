

export type EstadoReserva =
    | "ACTIVA"
    | "CANCELADA";

export interface ReservaApi {
    id: number;
    socioId: number;
    horarioClaseId: number;
    fechaReserva: string;
    estado: EstadoReserva;
    fechaCancelacion: string | null;
    cancelacionTardia: boolean;

    usuarioRegistro: string | null;
    usuarioCancelacion: string | null;
}


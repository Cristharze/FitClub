

export interface AsistenciaApi {
    id: number;
    reservaClaseId: number;
    fechaRegistro: string;
    presente: boolean;

    usuarioRegistro: string | null;
}


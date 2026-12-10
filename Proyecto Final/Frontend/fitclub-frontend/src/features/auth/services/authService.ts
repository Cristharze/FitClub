
import type { LoginRequest } from "../models/Auth";
import type { LoginResponse } from "../models/Auth";
import type { UsuarioActual } from "../models/Auth";
import {
    apiClient
} from "../../../api/apiClient";

import {
    eliminarToken,
    guardarToken,
    obtenerToken
} from "../utils/authStorage";









export const authService = {

    async iniciarSesion(
        datos: LoginRequest
    ): Promise<LoginResponse> {

        const respuesta =
            await apiClient
                .post<LoginResponse>(
                    "/auth/login",
                    datos
                );

        if (!respuesta.token) {

            throw new Error(
                "El backend no devolvió un token de autenticación"
            );
        }

        guardarToken(
            respuesta.token
        );

        return respuesta;
    },

    obtenerUsuarioActual(
        signal?: AbortSignal
    ): Promise<UsuarioActual> {

        return apiClient
            .get<UsuarioActual>(
                "/auth/me",
                signal
            );
    },

    obtenerToken():
        string | null {

        return obtenerToken();
    },

    haySesion():
        boolean {

        return Boolean(
            obtenerToken()
        );
    },

    cerrarSesion():
        void {

        eliminarToken();
    }

};
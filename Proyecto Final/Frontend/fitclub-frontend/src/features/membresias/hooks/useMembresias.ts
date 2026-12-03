import { useEffect, useState } from "react";
import type { Membresia } from "../models/Membresia";
import type { HistorialMembresiaApi } from "../models/HistorialMembresia";
import type { SocioApi } from "../../socios/models/Socio";
import type { Plan } from "../../planes/models/Plan";
import { membresiaService } from "../services/membresiaService";
import { historialMembresiaService } from "../services/historialMembresiaService";
import { socioService } from "../../socios/services/socioService";
import { planService } from "../../planes/services/planService";
import { isAbortError } from "../../../shared/utils/isAbortError";

export function useMembresias() {
    const [
        membresias,
        setMembresias
    ] =
        useState<Membresia[]>(
            []
        );

    const [
        historial,
        setHistorial
    ] =
        useState<
            HistorialMembresiaApi[]
        >([]);

    const [
        socios,
        setSocios
    ] =
        useState<SocioApi[]>(
            []
        );

    const [
        planes,
        setPlanes
    ] =
        useState<Plan[]>(
            []
        );

    const [
        cargando,
        setCargando
    ] =
        useState(true);

    const [
        error,
        setError
    ] =
        useState("");

    useEffect(() => {

        let activo =
            true;

        const controller =
            new AbortController();

        async function cargarDatos() {

            try {

                setCargando(
                    true
                );

                setError("");

                const [
                    listaMembresias,
                    listaHistorial,
                    paginaSocios,
                    listaPlanes
                ] =
                    await Promise.all([

                        membresiaService.listar(
                            undefined,
                            undefined,
                            controller.signal
                        ),

                        historialMembresiaService.listar(
                            controller.signal
                        ),

                        socioService.listar(
                            0,
                            100,
                            controller.signal
                        ),

                        planService.listar(
                            controller.signal
                        )

                    ]);

                if (!activo) {
                    return;
                }

                setMembresias(
                    listaMembresias
                );

                setHistorial(
                    [
                        ...listaHistorial
                    ].sort(
                        (a, b) =>
                            b.fechaCambio.localeCompare(
                                a.fechaCambio
                            )
                    )
                );

                setSocios(
                    paginaSocios.contenido
                );

                setPlanes(
                    listaPlanes
                );

            } catch (err) {

                if (
                    activo &&
                    !isAbortError(err)
                ) {

                    setError(
                        err instanceof Error
                            ? err.message
                            : "No se pudieron cargar las membresías."
                    );
                }

            } finally {

                if (activo) {

                    setCargando(
                        false
                    );
                }
            }
        }

        void cargarDatos();

        return () => {

            activo = false;

            controller.abort();

        };

    }, []);

    return { membresias, setMembresias, historial, setHistorial, socios, planes, cargando, setCargando, error, setError };
}

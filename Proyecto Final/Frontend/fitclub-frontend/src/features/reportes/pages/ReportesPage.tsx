import {
    useEffect,
    useMemo,
    useState
} from "react";

import {
    Button
} from "../../../components/ui/Button";

import {
    EmptyState
} from "../../../components/ui/EmptyState";

import {
    MetricCard
} from "../../../components/ui/MetricCard";

import {
    SelectFilter
} from "../../../components/ui/SelectFilter";

import {
    claseService
} from "../../clases/services/claseService";

import {
    horarioService
} from "../../horarios/services/horarioService";

import {
    instructorService
} from "../../instructores/services/instructorService";

import {
    reporteService
} from "../services/reporteService";

import {
    isAbortError
} from "../../../shared/utils/isAbortError";

import type { ClaseApi } from "../../clases/models/Clase";
import type { HorarioApi } from "../../horarios/models/Horario";
import type { InstructorApi } from "../../instructores/models/Instructor";
import type { ReporteOcupacionApi } from "../models/ReporteOcupacion";
import type { ReporteOcupacionClaseApi } from "../models/ReporteOcupacionClase";

import "../styles/Reportes.css";

type TipoReporte =
    | "HORARIO"
    | "CLASE";

function fechaHoraHorario(
    horario: HorarioApi
): number {

    return new Date(
        `${horario.fecha}T${horario.horaInicio}`
    ).getTime();
}

export default function ReportesPage() {

    const [
        horarios,
        setHorarios
    ] =
        useState<HorarioApi[]>(
            []
        );

    const [
        clases,
        setClases
    ] =
        useState<ClaseApi[]>(
            []
        );

    const [
        instructores,
        setInstructores
    ] =
        useState<InstructorApi[]>(
            []
        );

    const [
        tipoReporte,
        setTipoReporte
    ] =
        useState<TipoReporte>(
            "HORARIO"
        );

    const [
        filtroClase,
        setFiltroClase
    ] =
        useState("");

    const [
        horarioId,
        setHorarioId
    ] =
        useState("");

    const [
        claseIdReporte,
        setClaseIdReporte
    ] =
        useState("");

    const [
        reporteHorario,
        setReporteHorario
    ] =
        useState<
            ReporteOcupacionApi | null
        >(null);

    const [
        reporteClase,
        setReporteClase
    ] =
        useState<
            ReporteOcupacionClaseApi | null
        >(null);

    const [
        cargando,
        setCargando
    ] =
        useState(true);

    const [
        cargandoReporte,
        setCargandoReporte
    ] =
        useState(false);

    const [
        error,
        setError
    ] =
        useState("");

    async function cargarCatalogos(
        signal?: AbortSignal
    ) {

        const [
            listaHorarios,
            paginaClases,
            paginaInstructores
        ] =
            await Promise.all([

                horarioService.listar(
                    signal
                ),

                claseService.listar(
                    0,
                    100,
                    signal
                ),

                instructorService.listar(
                    0,
                    100,
                    signal
                )

            ]);

        setHorarios(
            [...listaHorarios]
                .sort(
                    (a, b) =>
                        fechaHoraHorario(a) -
                        fechaHoraHorario(b)
                )
        );

        setClases(
            paginaClases.contenido
        );

        setInstructores(
            paginaInstructores.contenido
        );
    }

    useEffect(() => {

        const controller =
            new AbortController();

        let activo =
            true;

        async function iniciar() {

            try {

                setCargando(
                    true
                );

                setError("");

                await cargarCatalogos(
                    controller.signal
                );

            } catch (err) {

                if (
                    activo &&
                    !isAbortError(
                        err
                    )
                ) {

                    setError(
                        err instanceof Error
                            ? err.message
                            : "No se pudieron cargar los datos para reportes."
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

        void iniciar();

        return () => {

            activo =
                false;

            controller.abort();

        };

    }, []);

    const clasesPorId =
        useMemo(
            () =>
                new Map(
                    clases.map(
                        (clase) => [
                            clase.id,
                            clase
                        ]
                    )
                ),
            [clases]
        );

    const instructoresPorId =
        useMemo(
            () =>
                new Map(
                    instructores.map(
                        (instructor) => [
                            instructor.id,
                            instructor
                        ]
                    )
                ),
            [instructores]
        );

    const horariosFiltrados =
        useMemo(() => {

            if (
                !filtroClase
            ) {
                return horarios;
            }

            const claseId =
                Number(
                    filtroClase
                );

            return horarios.filter(
                (horario) =>
                    horario.claseId ===
                    claseId
            );

        }, [
            horarios,
            filtroClase
        ]);

    const horarioSeleccionado =
        useMemo(
            () =>
                horarios.find(
                    (horario) =>
                        horario.id ===
                        Number(
                            horarioId
                        )
                ),
            [
                horarios,
                horarioId
            ]
        );

    const instructorSeleccionado =
        useMemo(
            () =>
                horarioSeleccionado
                    ? instructoresPorId.get(
                        horarioSeleccionado.instructorId
                    )
                    : undefined,
            [
                horarioSeleccionado,
                instructoresPorId
            ]
        );

    useEffect(() => {

        if (
            !horarioId
        ) {
            return;
        }

        const sigueVisible =
            horariosFiltrados.some(
                (horario) =>
                    horario.id ===
                    Number(
                        horarioId
                    )
            );

        if (
            !sigueVisible
        ) {

            setHorarioId("");

            setReporteHorario(
                null
            );
        }

    }, [
        filtroClase,
        horarioId,
        horariosFiltrados
    ]);

    function cambiarTipo(
        tipo: TipoReporte
    ) {

        setTipoReporte(
            tipo
        );

        setError("");

        setReporteHorario(
            null
        );

        setReporteClase(
            null
        );
    }

    async function actualizarCatalogos() {

        try {

            setCargando(
                true
            );

            setError("");

            await cargarCatalogos();

            setReporteHorario(
                null
            );

            setReporteClase(
                null
            );

        } catch (err) {

            setError(
                err instanceof Error
                    ? err.message
                    : "No se pudieron actualizar los datos."
            );

        } finally {

            setCargando(
                false
            );
        }
    }

    async function consultarHorario() {

        if (
            !horarioId
        ) {

            setError(
                "Selecciona un horario para consultar."
            );

            return;
        }

        setCargandoReporte(
            true
        );

        setError("");

        setReporteHorario(
            null
        );

        try {

            const resultado =
                await reporteService
                    .obtenerOcupacionPorHorario(
                        Number(
                            horarioId
                        )
                    );

            setReporteHorario(
                resultado
            );

        } catch (err) {

            setError(
                err instanceof Error
                    ? err.message
                    : "No se pudo consultar la ocupación del horario."
            );

        } finally {

            setCargandoReporte(
                false
            );
        }
    }

    async function consultarClase() {

        if (
            !claseIdReporte
        ) {

            setError(
                "Selecciona una clase para consultar."
            );

            return;
        }

        setCargandoReporte(
            true
        );

        setError("");

        setReporteClase(
            null
        );

        try {

            const resultado =
                await reporteService
                    .obtenerOcupacionPorClase(
                        Number(
                            claseIdReporte
                        )
                    );

            setReporteClase(
                resultado
            );

        } catch (err) {

            setError(
                err instanceof Error
                    ? err.message
                    : "No se pudo consultar la ocupación de la clase."
            );

        } finally {

            setCargandoReporte(
                false
            );
        }
    }

    return (
        <section className="reportes-page">

            <header className="reportes-header">

                <div>

                    <h1>
                        Reportes de Ocupación
                    </h1>

                    <p>
                        Consulta indicadores por horario
                        o el consolidado completo de una clase.
                    </p>

                </div>

                <Button
                    type="button"
                    variant="secondary"
                    disabled={
                        cargando ||
                        cargandoReporte
                    }
                    onClick={() =>
                        void actualizarCatalogos()
                    }
                >
                    Actualizar datos
                </Button>

            </header>

            {error && (

                <div
                    className="reportes-error"
                    role="alert"
                >
                    {error}
                </div>

            )}

            <div className="reportes-view-switch">

                <Button
                    type="button"
                    variant={
                        tipoReporte ===
                        "HORARIO"
                            ? "primary"
                            : "secondary"
                    }
                    onClick={() =>
                        cambiarTipo(
                            "HORARIO"
                        )
                    }
                >
                    Por horario
                </Button>

                <Button
                    type="button"
                    variant={
                        tipoReporte ===
                        "CLASE"
                            ? "primary"
                            : "secondary"
                    }
                    onClick={() =>
                        cambiarTipo(
                            "CLASE"
                        )
                    }
                >
                    Por clase
                </Button>

            </div>

            {cargando ? (

                <p>
                    Cargando información para reportes...
                </p>

            ) : tipoReporte ===
            "HORARIO" ? (

                <>

                    <section className="filter-panel">

                        <div className="filter-panel__grid">

                            <SelectFilter
                                label="Filtrar por clase"
                                value={
                                    filtroClase
                                }
                                options={[
                                    {
                                        value: "",
                                        label:
                                            "Todas las clases"
                                    },

                                    ...clases.map(
                                        (clase) => ({
                                            value:
                                                String(
                                                    clase.id
                                                ),
                                            label:
                                            clase.nombre
                                        })
                                    )
                                ]}
                                onChange={
                                    (value) => {

                                        setFiltroClase(
                                            value
                                        );

                                        setReporteHorario(
                                            null
                                        );
                                    }
                                }
                            />

                            <SelectFilter
                                label="Horario"
                                value={
                                    horarioId
                                }
                                options={[
                                    {
                                        value: "",
                                        label:
                                            "Seleccionar horario"
                                    },

                                    ...horariosFiltrados.map(
                                        (horario) => {

                                            const clase =
                                                clasesPorId.get(
                                                    horario.claseId
                                                );

                                            const instructor =
                                                instructoresPorId.get(
                                                    horario.instructorId
                                                );

                                            return {
                                                value:
                                                    String(
                                                        horario.id
                                                    ),

                                                label:
                                                    `${clase?.nombre ?? `Clase #${horario.claseId}`} — ${horario.fecha} — ${horario.horaInicio.slice(0, 5)} — ${instructor?.nombre ?? `Instructor #${horario.instructorId}`}`
                                            };
                                        }
                                    )
                                ]}
                                onChange={
                                    (value) => {

                                        setHorarioId(
                                            value
                                        );

                                        setReporteHorario(
                                            null
                                        );
                                    }
                                }
                            />

                        </div>

                        <div className="reportes-filter-actions">

                            <Button
                                type="button"
                                disabled={
                                    !horarioId ||
                                    cargandoReporte
                                }
                                loading={
                                    cargandoReporte
                                }
                                onClick={() =>
                                    void consultarHorario()
                                }
                            >
                                Consultar ocupación por horario
                            </Button>

                        </div>

                    </section>

                    {
                        horarios.length ===
                        0
                            ? (

                                <EmptyState
                                    title="No hay horarios"
                                    description={
                                        "Primero deben existir horarios para calcular ocupación."
                                    }
                                />

                            )
                            : !horarioId
                                ? (

                                    <EmptyState
                                        title="Selecciona un horario"
                                        description={
                                            "Elige una clase y un horario para consultar su ocupación."
                                        }
                                    />

                                )
                                : reporteHorario
                                    ? (

                                        <>

                                            <div className="reportes-grid">

                                                <MetricCard
                                                    label="Cupo máximo"
                                                    value={
                                                        reporteHorario.cupoMaximo
                                                    }
                                                    helper={
                                                        reporteHorario.clase
                                                    }
                                                />

                                                <MetricCard
                                                    label="Reservas activas"
                                                    value={
                                                        reporteHorario.reservasActivas
                                                    }
                                                    helper={
                                                        "Reservas que ocupan cupo"
                                                    }
                                                />

                                                <MetricCard
                                                    label="Cupos disponibles"
                                                    value={
                                                        reporteHorario.cuposDisponibles
                                                    }
                                                    helper={
                                                        "Espacios restantes"
                                                    }
                                                />

                                                <MetricCard
                                                    label="Ocupación %"
                                                    value={
                                                        Math.round(
                                                            reporteHorario.porcentajeOcupacion
                                                        )
                                                    }
                                                    helper={
                                                        `${reporteHorario.porcentajeOcupacion.toFixed(1)}% de ocupación`
                                                    }
                                                />

                                            </div>

                                            <section className="reportes-detail">

                                                <h2>
                                                    Detalle del horario
                                                </h2>

                                                <div className="reportes-detail-grid">

                                                    <div className="reportes-detail-item">

                                                        <span>
                                                            Horario ID
                                                        </span>

                                                        <strong>
                                                            {
                                                                reporteHorario.horarioId
                                                            }
                                                        </strong>

                                                    </div>

                                                    <div className="reportes-detail-item">

                                                        <span>
                                                            Clase
                                                        </span>

                                                        <strong>
                                                            {
                                                                reporteHorario.clase
                                                            }
                                                        </strong>

                                                    </div>

                                                    <div className="reportes-detail-item">

                                                        <span>
                                                            Fecha
                                                        </span>

                                                        <strong>
                                                            {
                                                                horarioSeleccionado?.fecha ??
                                                                "—"
                                                            }
                                                        </strong>

                                                    </div>

                                                    <div className="reportes-detail-item">

                                                        <span>
                                                            Horario
                                                        </span>

                                                        <strong>

                                                            {
                                                                horarioSeleccionado
                                                                    ? `${horarioSeleccionado.horaInicio.slice(0, 5)} - ${horarioSeleccionado.horaFin.slice(0, 5)}`
                                                                    : "—"
                                                            }

                                                        </strong>

                                                    </div>

                                                    <div className="reportes-detail-item">

                                                        <span>
                                                            Instructor
                                                        </span>

                                                        <strong>
                                                            {
                                                                instructorSeleccionado?.nombre ??
                                                                "—"
                                                            }
                                                        </strong>

                                                    </div>

                                                </div>

                                                <div
                                                    className="reportes-progress"
                                                    aria-label={
                                                        `Ocupación ${reporteHorario.porcentajeOcupacion.toFixed(1)} por ciento`
                                                    }
                                                >

                                                    <div
                                                        className="reportes-progress__bar"
                                                        style={{
                                                            width:
                                                                `${Math.min(
                                                                    Math.max(
                                                                        reporteHorario.porcentajeOcupacion,
                                                                        0
                                                                    ),
                                                                    100
                                                                )}%`
                                                        }}
                                                    />

                                                </div>

                                            </section>

                                        </>

                                    )
                                    : null
                    }

                </>

            ) : (

                <>

                    <section className="filter-panel">

                        <div className="filter-panel__grid">

                            <SelectFilter
                                label="Clase"
                                value={
                                    claseIdReporte
                                }
                                options={[
                                    {
                                        value: "",
                                        label:
                                            "Seleccionar clase"
                                    },

                                    ...clases.map(
                                        (clase) => ({
                                            value:
                                                String(
                                                    clase.id
                                                ),
                                            label:
                                            clase.nombre
                                        })
                                    )
                                ]}
                                onChange={
                                    (value) => {

                                        setClaseIdReporte(
                                            value
                                        );

                                        setReporteClase(
                                            null
                                        );
                                    }
                                }
                            />

                        </div>

                        <div className="reportes-filter-actions">

                            <Button
                                type="button"
                                disabled={
                                    !claseIdReporte ||
                                    cargandoReporte
                                }
                                loading={
                                    cargandoReporte
                                }
                                onClick={() =>
                                    void consultarClase()
                                }
                            >
                                Consultar ocupación por clase
                            </Button>

                        </div>

                    </section>

                    {
                        clases.length ===
                        0
                            ? (

                                <EmptyState
                                    title="No hay clases"
                                    description={
                                        "Primero deben existir clases para generar el reporte."
                                    }
                                />

                            )
                            : !claseIdReporte
                                ? (

                                    <EmptyState
                                        title="Selecciona una clase"
                                        description={
                                            "El reporte consolidará todos los horarios de la clase seleccionada."
                                        }
                                    />

                                )
                                : reporteClase
                                    ? (

                                        <>

                                            <div className="reportes-grid">

                                                <MetricCard
                                                    label="Horarios"
                                                    value={
                                                        reporteClase.cantidadHorarios
                                                    }
                                                    helper={
                                                        reporteClase.clase
                                                    }
                                                />

                                                <MetricCard
                                                    label="Cupo total"
                                                    value={
                                                        reporteClase.cupoTotal
                                                    }
                                                    helper={
                                                        "Suma del cupo de los horarios"
                                                    }
                                                />

                                                <MetricCard
                                                    label="Reservas activas"
                                                    value={
                                                        reporteClase.reservasActivas
                                                    }
                                                    helper={
                                                        "Reservas activas consolidadas"
                                                    }
                                                />

                                                <MetricCard
                                                    label="Cupos disponibles"
                                                    value={
                                                        reporteClase.cuposDisponibles
                                                    }
                                                    helper={
                                                        "Espacios disponibles consolidados"
                                                    }
                                                />

                                                <MetricCard
                                                    label="Ocupación %"
                                                    value={
                                                        Math.round(
                                                            reporteClase.porcentajeOcupacion
                                                        )
                                                    }
                                                    helper={
                                                        `${reporteClase.porcentajeOcupacion.toFixed(1)}% de ocupación`
                                                    }
                                                />

                                            </div>

                                            <section className="reportes-detail">

                                                <h2>
                                                    Detalle consolidado de la clase
                                                </h2>

                                                <div className="reportes-detail-grid">

                                                    <div className="reportes-detail-item">

                                                        <span>
                                                            Clase ID
                                                        </span>

                                                        <strong>
                                                            {
                                                                reporteClase.claseId
                                                            }
                                                        </strong>

                                                    </div>

                                                    <div className="reportes-detail-item">

                                                        <span>
                                                            Clase
                                                        </span>

                                                        <strong>
                                                            {
                                                                reporteClase.clase
                                                            }
                                                        </strong>

                                                    </div>

                                                    <div className="reportes-detail-item">

                                                        <span>
                                                            Cantidad de horarios
                                                        </span>

                                                        <strong>
                                                            {
                                                                reporteClase.cantidadHorarios
                                                            }
                                                        </strong>

                                                    </div>

                                                    <div className="reportes-detail-item">

                                                        <span>
                                                            Cupo total
                                                        </span>

                                                        <strong>
                                                            {
                                                                reporteClase.cupoTotal
                                                            }
                                                        </strong>

                                                    </div>

                                                </div>

                                                <div
                                                    className="reportes-progress"
                                                    aria-label={
                                                        `Ocupación ${reporteClase.porcentajeOcupacion.toFixed(1)} por ciento`
                                                    }
                                                >

                                                    <div
                                                        className="reportes-progress__bar"
                                                        style={{
                                                            width:
                                                                `${Math.min(
                                                                    Math.max(
                                                                        reporteClase.porcentajeOcupacion,
                                                                        0
                                                                    ),
                                                                    100
                                                                )}%`
                                                        }}
                                                    />

                                                </div>

                                            </section>

                                        </>

                                    )
                                    : null
                    }

                </>

            )}

            <p className="reportes-note">

                Los reportes de ocupación utilizan
                las reservas activas registradas por
                el backend.

                El reporte por horario conserva el
                cálculo existente y el reporte por
                clase consolida todos los horarios
                pertenecientes a esa clase.

            </p>

        </section>
    );
}
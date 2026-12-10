import {
    useEffect,
    useMemo,
    useState
} from "react";

import {
    useAuth
} from "../../auth/context/AuthContext";

import HorarioForm
    from "../components/HorarioForm";

import HorarioTable
    from "../components/HorarioTable";

import InstructorCalendar
    from "../components/InstructorCalendar";

import {
    Button
} from "../../../components/ui/Button";

import {
    ConfirmDialog
} from "../../../components/ui/ConfirmDialog";

import {
    EmptyState
} from "../../../components/ui/EmptyState";

import {
    Pagination
} from "../../../components/ui/Pagination";

import {
    SearchInput
} from "../../../components/ui/SearchInput";

import {
    SelectFilter
} from "../../../components/ui/SelectFilter";

import {
    useHorarios
} from "../hooks/useHorarios";

import type { ClaseApi } from "../../clases/models/Clase";
import type { HorarioApi } from "../models/Horario";
import type { HorarioRequest } from "../types/HorarioRequest";
import type { InstructorApi } from "../../instructores/models/Instructor";

import {
    claseService
} from "../../clases/services/claseService";

import {
    horarioService
} from "../services/horarioService";

import {
    instructorService
} from "../../instructores/services/instructorService";

import {
    isAbortError
} from "../../../shared/utils/isAbortError";

import "../styles/Horarios.css";

type VistaHorarios =
    | "LISTA"
    | "AGENDA";

export default function HorariosPage() {

    const {
        tieneRol
    } = useAuth();

    const puedeAdministrar =
        tieneRol(
            "ADMINISTRADOR"
        );

    const {
        data: horarios,
        setData: setHorarios,
        loading:
            cargandoHorarios,
        error:
            errorHorarios,
        setError:
            setErrorHorarios,
        reload
    } = useHorarios();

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
        cargandoCatalogos,
        setCargandoCatalogos
    ] =
        useState(true);

    const [
        horarioIdEditar,
        setHorarioIdEditar
    ] =
        useState<number | null>(
            null
        );

    const [
        horarioEditar,
        setHorarioEditar
    ] =
        useState<HorarioApi | null>(
            null
        );

    const [
        cargandoDetalle,
        setCargandoDetalle
    ] =
        useState(false);

    const [
        guardando,
        setGuardando
    ] =
        useState(false);

    const [
        eliminandoId,
        setEliminandoId
    ] =
        useState<number | null>(
            null
        );

    const [
        pendingDelete,
        setPendingDelete
    ] =
        useState<HorarioApi | null>(
            null
        );

    const [
        mostrarFormulario,
        setMostrarFormulario
    ] =
        useState(false);

    const [
        vista,
        setVista
    ] =
        useState<VistaHorarios>(
            "LISTA"
        );

    const [
        search,
        setSearch
    ] =
        useState("");

    const [
        filtroClase,
        setFiltroClase
    ] =
        useState("");

    const [
        filtroInstructor,
        setFiltroInstructor
    ] =
        useState("");

    const [
        page,
        setPage
    ] =
        useState(1);

    const [
        pageSize,
        setPageSize
    ] =
        useState(10);

    const [
        errorCatalogos,
        setErrorCatalogos
    ] =
        useState("");

    const [
        errorOperacion,
        setErrorOperacion
    ] =
        useState("");

    const [
        mensaje,
        setMensaje
    ] =
        useState("");

    useEffect(() => {

        const controller =
            new AbortController();

        let ignore =
            false;

        async function cargarCatalogos() {

            try {

                setCargandoCatalogos(
                    true
                );

                setErrorCatalogos(
                    ""
                );

                const [
                    paginaClases,
                    paginaInstructores
                ] =
                    await Promise.all([

                        claseService.listar(
                            0,
                            100,
                            controller.signal
                        ),

                        instructorService.listar(
                            0,
                            100,
                            controller.signal
                        )

                    ]);

                if (!ignore) {

                    setClases(
                        paginaClases.contenido
                    );

                    setInstructores(
                        paginaInstructores.contenido
                    );
                }

            } catch (err) {

                if (
                    !ignore &&
                    !isAbortError(err)
                ) {

                    setErrorCatalogos(
                        err instanceof Error
                            ? err.message
                            : "No se pudieron cargar clases e instructores."
                    );
                }

            } finally {

                if (
                    !ignore &&
                    !controller.signal.aborted
                ) {

                    setCargandoCatalogos(
                        false
                    );
                }
            }
        }

        void cargarCatalogos();

        return () => {

            ignore = true;

            controller.abort();

        };

    }, []);

    useEffect(() => {

        if (
            !puedeAdministrar ||
            horarioIdEditar ===
            null
        ) {
            return;
        }

        const controller =
            new AbortController();

        let ignore =
            false;

        async function cargarDetalle() {

            try {

                setCargandoDetalle(
                    true
                );

                setErrorOperacion(
                    ""
                );

                const horario =
                    await horarioService
                        .buscarPorId(
                            horarioIdEditar!,
                            controller.signal
                        );

                if (!ignore) {

                    setHorarioEditar(
                        horario
                    );

                    setMostrarFormulario(
                        true
                    );
                }

            } catch (err) {

                if (
                    !ignore &&
                    !isAbortError(err)
                ) {

                    setErrorOperacion(
                        err instanceof Error
                            ? err.message
                            : "No se pudo cargar el horario."
                    );
                }

            } finally {

                if (
                    !ignore &&
                    !controller.signal.aborted
                ) {

                    setCargandoDetalle(
                        false
                    );
                }
            }
        }

        void cargarDetalle();

        return () => {

            ignore = true;

            controller.abort();

        };

    }, [
        horarioIdEditar,
        puedeAdministrar
    ]);

    useEffect(() => {

        if (!mensaje) {
            return;
        }

        const timer =
            window.setTimeout(
                () =>
                    setMensaje(""),
                2500
            );

        return () =>
            window.clearTimeout(
                timer
            );

    }, [mensaje]);

    useEffect(() => {

        setPage(1);

    }, [
        search,
        filtroClase,
        filtroInstructor,
        pageSize
    ]);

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

            const term =
                search
                    .trim()
                    .toLowerCase();

            return horarios.filter(
                (horario) => {

                    const clase =
                        clasesPorId.get(
                            horario.claseId
                        );

                    const instructor =
                        instructoresPorId.get(
                            horario.instructorId
                        );

                    const texto = [
                        clase?.nombre ?? "",
                        instructor?.nombre ?? "",
                        instructor?.especialidad ?? "",
                        horario.fecha,
                        horario.horaInicio,
                        horario.horaFin
                    ]
                        .join(" ")
                        .toLowerCase();

                    const coincideTexto =
                        !term ||
                        texto.includes(
                            term
                        );

                    const coincideClase =
                        !filtroClase ||
                        horario.claseId ===
                        Number(
                            filtroClase
                        );

                    const coincideInstructor =
                        !filtroInstructor ||
                        horario.instructorId ===
                        Number(
                            filtroInstructor
                        );

                    return (
                        coincideTexto &&
                        coincideClase &&
                        coincideInstructor
                    );
                }
            );

        }, [
            horarios,
            search,
            filtroClase,
            filtroInstructor,
            clasesPorId,
            instructoresPorId
        ]);

    const totalPages =
        Math.max(
            1,
            Math.ceil(
                horariosFiltrados.length /
                pageSize
            )
        );

    useEffect(() => {

        if (
            page >
            totalPages
        ) {

            setPage(
                totalPages
            );
        }

    }, [
        page,
        totalPages
    ]);

    const horariosVisibles =
        useMemo(() => {

            const inicio =
                (page - 1) *
                pageSize;

            return horariosFiltrados
                .slice(
                    inicio,
                    inicio + pageSize
                );

        }, [
            horariosFiltrados,
            page,
            pageSize
        ]);

    const cargando =
        cargandoHorarios ||
        cargandoCatalogos;

    const error =
        errorOperacion ||
        errorCatalogos ||
        errorHorarios;

    function nuevoHorario() {

        if (!puedeAdministrar) {
            return;
        }

        setHorarioIdEditar(
            null
        );

        setHorarioEditar(
            null
        );

        setMostrarFormulario(
            true
        );

        setErrorOperacion("");
        setErrorHorarios("");
        setMensaje("");
    }

    function editarHorario(
        id: number
    ) {

        if (
            !puedeAdministrar ||
            cargandoDetalle ||
            guardando ||
            eliminandoId !== null
        ) {
            return;
        }

        setErrorOperacion("");
        setMensaje("");

        setHorarioIdEditar(
            id
        );
    }

    async function guardarHorario(
        datos: HorarioRequest
    ) {

        if (!puedeAdministrar) {

            throw new Error(
                "Solo ADMINISTRADOR puede crear o editar horarios."
            );
        }

        if (guardando) {
            return;
        }

        setGuardando(
            true
        );

        setErrorOperacion(
            ""
        );

        try {

            if (horarioEditar) {

                const actualizado =
                    await horarioService
                        .actualizar(
                            horarioEditar.id,
                            datos
                        );

                setHorarios(
                    (anteriores) =>
                        anteriores.map(
                            (horario) =>
                                horario.id ===
                                actualizado.id
                                    ? actualizado
                                    : horario
                        )
                );

                setMensaje(
                    "Horario actualizado correctamente."
                );

            } else {

                const creado =
                    await horarioService
                        .crear(
                            datos
                        );

                setHorarios(
                    (anteriores) => [
                        creado,
                        ...anteriores
                    ]
                );

                setMensaje(
                    "Horario registrado correctamente."
                );
            }

            setHorarioIdEditar(
                null
            );

            setHorarioEditar(
                null
            );

            setMostrarFormulario(
                false
            );

        } catch (err) {

            setErrorOperacion(
                err instanceof Error
                    ? err.message
                    : "No se pudo guardar el horario."
            );

            throw err;

        } finally {

            setGuardando(
                false
            );
        }
    }

    function solicitarEliminar(
        horario: HorarioApi
    ) {

        if (!puedeAdministrar) {
            return;
        }

        setPendingDelete(
            horario
        );

        setErrorOperacion("");
        setMensaje("");
    }

    async function confirmarEliminar() {

        if (
            !pendingDelete ||
            !puedeAdministrar
        ) {
            return;
        }

        const horario =
            pendingDelete;

        setEliminandoId(
            horario.id
        );

        setErrorOperacion(
            ""
        );

        try {

            await horarioService
                .eliminar(
                    horario.id
                );

            setHorarios(
                (actuales) =>
                    actuales.filter(
                        (item) =>
                            item.id !==
                            horario.id
                    )
            );

            if (
                horarioEditar?.id ===
                horario.id
            ) {

                setHorarioIdEditar(
                    null
                );

                setHorarioEditar(
                    null
                );

                setMostrarFormulario(
                    false
                );
            }

            setPendingDelete(
                null
            );

            setMensaje(
                "Horario eliminado correctamente."
            );

        } catch (err) {

            setErrorOperacion(
                err instanceof Error
                    ? err.message
                    : "No se pudo eliminar el horario."
            );

        } finally {

            setEliminandoId(
                null
            );
        }
    }

    function cancelarFormulario() {

        if (guardando) {
            return;
        }

        setHorarioIdEditar(
            null
        );

        setHorarioEditar(
            null
        );

        setMostrarFormulario(
            false
        );
    }

    return (
        <section className="horarios-page">

            <header className="horarios-header">

                <div>

                    <h1>
                        Gestión de Horarios
                    </h1>

                    <p>
                        Programa clases y consulta
                        el calendario de los instructores.
                    </p>

                </div>

                <div className="module-toolbar__actions">

                    <Button
                        type="button"
                        variant="secondary"
                        disabled={
                            cargando ||
                            guardando ||
                            cargandoDetalle ||
                            eliminandoId !== null
                        }
                        onClick={
                            reload
                        }
                    >
                        Actualizar horarios
                    </Button>

                    {puedeAdministrar && (

                        <Button
                            type="button"
                            disabled={
                                cargando ||
                                guardando ||
                                cargandoDetalle ||
                                eliminandoId !== null
                            }
                            onClick={
                                nuevoHorario
                            }
                        >
                            + Nuevo horario
                        </Button>

                    )}

                </div>

            </header>

            {mensaje && (

                <div
                    className="horarios-success"
                    role="status"
                >
                    {mensaje}
                </div>

            )}

            {error && (

                <div
                    className="horarios-error"
                    role="alert"
                >
                    {error}
                </div>

            )}

            {
                cargandoDetalle &&
                puedeAdministrar && (

                    <p>
                        Cargando detalle del horario...
                    </p>

                )
            }

            {
                puedeAdministrar &&
                mostrarFormulario && (

                    <HorarioForm
                        clases={
                            clases
                        }
                        instructores={
                            instructores
                        }
                        horarioEditar={
                            horarioEditar
                        }
                        onGuardar={
                            guardarHorario
                        }
                        onCancelar={
                            cancelarFormulario
                        }
                    />

                )
            }

            <div className="horarios-view-switch">

                <Button
                    type="button"
                    variant={
                        vista ===
                        "LISTA"
                            ? "primary"
                            : "secondary"
                    }
                    onClick={() =>
                        setVista(
                            "LISTA"
                        )
                    }
                >
                    Lista
                </Button>

                <Button
                    type="button"
                    variant={
                        vista ===
                        "AGENDA"
                            ? "primary"
                            : "secondary"
                    }
                    onClick={() =>
                        setVista(
                            "AGENDA"
                        )
                    }
                >
                    Calendario de instructores
                </Button>

            </div>

            <section className="filter-panel">

                <div className="filter-panel__grid">

                    <SearchInput
                        label="Buscar horario"
                        value={
                            search
                        }
                        placeholder={
                            "Clase, instructor, especialidad o fecha"
                        }
                        onChange={
                            setSearch
                        }
                    />

                    <SelectFilter
                        label="Clase"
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
                                        String(clase.id),
                                    label:
                                    clase.nombre
                                })
                            )
                        ]}
                        onChange={
                            setFiltroClase
                        }
                    />

                    <SelectFilter
                        label="Instructor"
                        value={
                            filtroInstructor
                        }
                        options={[
                            {
                                value: "",
                                label:
                                    "Todos los instructores"
                            },
                            ...instructores.map(
                                (instructor) => ({
                                    value:
                                        String(instructor.id),
                                    label:
                                    instructor.nombre
                                })
                            )
                        ]}
                        onChange={
                            setFiltroInstructor
                        }
                    />

                    {
                        vista ===
                        "LISTA" && (

                            <SelectFilter
                                label="Registros por página"
                                value={
                                    String(pageSize)
                                }
                                options={[
                                    {
                                        value: "5",
                                        label: "5"
                                    },
                                    {
                                        value: "10",
                                        label: "10"
                                    },
                                    {
                                        value: "20",
                                        label: "20"
                                    }
                                ]}
                                onChange={
                                    (value) =>
                                        setPageSize(
                                            Number(value)
                                        )
                                }
                            />

                        )
                    }

                </div>

            </section>

            <p className="results-summary">

                {
                    vista ===
                    "LISTA"
                        ? `Mostrando ${horariosVisibles.length} de ${horariosFiltrados.length} resultado(s).`
                        : `Mostrando ${horariosFiltrados.length} horario(s) en el calendario.`
                }

            </p>

            {cargando ? (

                <p>
                    Cargando información...
                </p>

            ) : horariosFiltrados.length ===
            0 ? (

                <EmptyState
                    title="No existen horarios"
                    description={
                        "No hay resultados que coincidan con la búsqueda y los filtros."
                    }
                />

            ) : vista ===
            "LISTA" ? (

                <>

                    <HorarioTable
                        horarios={
                            horariosVisibles
                        }
                        clases={
                            clases
                        }
                        instructores={
                            instructores
                        }
                        puedeEditar={
                            puedeAdministrar
                        }
                        puedeEliminar={
                            puedeAdministrar
                        }
                        onEditar={
                            editarHorario
                        }
                        onEliminar={
                            solicitarEliminar
                        }
                        cargandoDetalle={
                            cargandoDetalle ||
                            guardando
                        }
                        eliminandoId={
                            eliminandoId
                        }
                    />

                    <Pagination
                        page={
                            page
                        }
                        totalPages={
                            totalPages
                        }
                        onPageChange={
                            setPage
                        }
                    />

                </>

            ) : (

                <InstructorCalendar
                    horarios={
                        horariosFiltrados
                    }
                    clases={
                        clases
                    }
                    instructores={
                        instructores
                    }
                    puedeEditar={
                        puedeAdministrar
                    }
                    puedeEliminar={
                        puedeAdministrar
                    }
                    cargandoDetalle={
                        cargandoDetalle ||
                        guardando
                    }
                    eliminandoId={
                        eliminandoId
                    }
                    onEditar={
                        editarHorario
                    }
                    onEliminar={
                        solicitarEliminar
                    }
                />

            )}

            <p className="horarios-note">

                {
                    puedeAdministrar
                        ? "Puedes consultar, crear, editar y eliminar horarios desde la lista o el calendario."
                        : "Tu rol tiene acceso de consulta. Crear, editar o eliminar horarios requiere ADMINISTRADOR."
                }

            </p>

            <ConfirmDialog
                open={
                    pendingDelete !== null
                }
                title="Eliminar horario"
                message={
                    pendingDelete
                        ? `¿Deseas eliminar el horario #${pendingDelete.id} del ${pendingDelete.fecha}? Si tiene reservas relacionadas, el backend puede rechazar la operación.`
                        : ""
                }
                confirmLabel="Eliminar"
                confirming={
                    eliminandoId !== null
                }
                onConfirm={() =>
                    void confirmarEliminar()
                }
                onCancel={() =>
                    setPendingDelete(
                        null
                    )
                }
            />

        </section>
    );
}
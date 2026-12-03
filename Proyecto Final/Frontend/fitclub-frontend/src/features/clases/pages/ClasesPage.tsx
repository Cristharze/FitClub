import {
    useEffect,
    useMemo,
    useState
} from "react";

import {
    useAuth
} from "../../auth/context/AuthContext";

import ClaseForm
    from "../components/ClaseForm";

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
    useClases
} from "../hooks/useClases";

import type { ClaseApi } from "../models/Clase";

import {
    claseService
} from "../services/claseService";

import type { ClaseRequest } from "../types/ClaseRequest";

import "../../../styles/catalogos.css";
import "../../../styles/tables.css";

export default function ClasesPage() {

    const {
        tieneRol
    } = useAuth();

    const puedeAdministrar =
        tieneRol(
            "ADMINISTRADOR"
        );

    const {
        data: clases,
        setData: setClases,
        loading: cargando,
        error,
        setError,
        reload
    } = useClases();

    const [
        mostrarFormulario,
        setMostrarFormulario
    ] =
        useState(false);

    const [
        claseEditar,
        setClaseEditar
    ] =
        useState<ClaseApi | null>(
            null
        );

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
        useState<ClaseApi | null>(
            null
        );

    const [
        mensaje,
        setMensaje
    ] =
        useState("");

    const [
        search,
        setSearch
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

    useEffect(() => {

        setPage(1);

    }, [
        search,
        pageSize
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

    const clasesFiltradas =
        useMemo(() => {

            const term =
                search
                    .trim()
                    .toLowerCase();

            if (!term) {
                return clases;
            }

            return clases.filter(
                (clase) =>
                    [
                        clase.nombre,
                        clase.descripcion,
                        String(clase.cupoMaximo)
                    ]
                        .join(" ")
                        .toLowerCase()
                        .includes(term)
            );

        }, [
            clases,
            search
        ]);

    const totalPages =
        Math.max(
            1,
            Math.ceil(
                clasesFiltradas.length /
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

    const clasesVisibles =
        useMemo(() => {

            const inicio =
                (page - 1) *
                pageSize;

            return clasesFiltradas
                .slice(
                    inicio,
                    inicio + pageSize
                );

        }, [
            clasesFiltradas,
            page,
            pageSize
        ]);

    const ocupada =
        guardando ||
        eliminandoId !== null;

    function nuevaClase() {

        if (!puedeAdministrar) {
            return;
        }

        setClaseEditar(
            null
        );

        setMostrarFormulario(
            true
        );

        setError("");
        setMensaje("");
    }

    function editarClase(
        clase: ClaseApi
    ) {

        if (!puedeAdministrar) {
            return;
        }

        setClaseEditar(
            clase
        );

        setMostrarFormulario(
            true
        );

        setError("");
        setMensaje("");
    }

    function cancelarFormulario() {

        if (guardando) {
            return;
        }

        setClaseEditar(
            null
        );

        setMostrarFormulario(
            false
        );
    }

    async function guardarClase(
        datos: ClaseRequest
    ) {

        if (!puedeAdministrar) {

            throw new Error(
                "Solo ADMINISTRADOR puede crear o editar clases."
            );
        }

        if (guardando) {
            return;
        }

        setGuardando(
            true
        );

        setError("");

        try {

            if (claseEditar) {

                const actualizada =
                    await claseService
                        .actualizar(
                            claseEditar.id,
                            datos
                        );

                setClases(
                    (actuales) =>
                        actuales.map(
                            (clase) =>
                                clase.id ===
                                actualizada.id
                                    ? actualizada
                                    : clase
                        )
                );

                setMensaje(
                    "Clase actualizada correctamente."
                );

            } else {

                const creada =
                    await claseService
                        .crear(
                            datos
                        );

                setClases(
                    (actuales) => [
                        creada,
                        ...actuales
                    ]
                );

                setMensaje(
                    "Clase registrada correctamente."
                );
            }

            setClaseEditar(
                null
            );

            setMostrarFormulario(
                false
            );

        } catch (err) {

            setError(
                err instanceof Error
                    ? err.message
                    : "No se pudo guardar la clase."
            );

            throw err;

        } finally {

            setGuardando(
                false
            );
        }
    }

    function solicitarEliminar(
        clase: ClaseApi
    ) {

        if (!puedeAdministrar) {
            return;
        }

        setPendingDelete(
            clase
        );

        setError("");
        setMensaje("");
    }

    async function confirmarEliminar() {

        if (
            !pendingDelete ||
            !puedeAdministrar
        ) {
            return;
        }

        const clase =
            pendingDelete;

        setEliminandoId(
            clase.id
        );

        setError("");

        try {

            await claseService
                .eliminar(
                    clase.id
                );

            setClases(
                (actuales) =>
                    actuales.filter(
                        (item) =>
                            item.id !==
                            clase.id
                    )
            );

            setPendingDelete(
                null
            );

            setMensaje(
                "Clase eliminada correctamente."
            );

        } catch (err) {

            setError(
                err instanceof Error
                    ? err.message
                    : "No se pudo eliminar la clase."
            );

        } finally {

            setEliminandoId(
                null
            );
        }
    }

    return (
        <section className="catalog-page module-page">

            <header className="catalog-header">

                <div>

                    <h1>
                        Gestión de Clases
                    </h1>

                    <p>
                        Consulta de las clases
                        disponibles en FitClub.
                    </p>

                </div>

                <div className="catalog-actions">

                    <Button
                        type="button"
                        variant="secondary"
                        disabled={
                            cargando ||
                            ocupada
                        }
                        onClick={
                            reload
                        }
                    >
                        Actualizar lista
                    </Button>

                    {puedeAdministrar && (

                        <Button
                            type="button"
                            disabled={
                                cargando ||
                                ocupada
                            }
                            onClick={
                                nuevaClase
                            }
                        >
                            + Nueva clase
                        </Button>

                    )}

                </div>

            </header>

            {mensaje && (

                <div
                    className="catalog-success"
                    role="status"
                >
                    {mensaje}
                </div>

            )}

            {error && (

                <div
                    className="catalog-error"
                    role="alert"
                >
                    {error}
                </div>

            )}

            {
                puedeAdministrar &&
                mostrarFormulario && (

                    <ClaseForm
                        key={
                            claseEditar?.id ??
                            "nueva"
                        }
                        claseEditar={
                            claseEditar
                        }
                        onGuardar={
                            guardarClase
                        }
                        onCancelar={
                            cancelarFormulario
                        }
                    />

                )
            }

            <section className="filter-panel">

                <div className="filter-panel__grid">

                    <SearchInput
                        label="Buscar clase"
                        value={
                            search
                        }
                        placeholder={
                            "Nombre, descripción o cupo"
                        }
                        onChange={
                            setSearch
                        }
                    />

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

                </div>

            </section>

            <p className="results-summary">

                Mostrando{" "}
                {clasesVisibles.length}
                {" "}de{" "}
                {clasesFiltradas.length}
                {" "}resultado(s).

            </p>

            {cargando ? (

                <p>
                    Cargando clases...
                </p>

            ) : clasesFiltradas.length ===
            0 ? (

                <EmptyState
                    title="No se encontraron clases"
                    description={
                        puedeAdministrar
                            ? "Prueba con otra búsqueda o registra una nueva clase."
                            : "Prueba con otro término de búsqueda."
                    }
                />

            ) : (

                <>

                    <div className="table-wrapper">

                        <table className="fitclub-table">

                            <thead>

                            <tr>

                                <th>ID</th>
                                <th>Nombre</th>
                                <th>Descripción</th>
                                <th>Cupo máximo</th>

                                {puedeAdministrar && (
                                    <th>
                                        Acciones
                                    </th>
                                )}

                            </tr>

                            </thead>

                            <tbody>

                            {clasesVisibles.map(
                                (clase) => (

                                    <tr key={clase.id}>

                                        <td>
                                            {clase.id}
                                        </td>

                                        <td>
                                            {clase.nombre}
                                        </td>

                                        <td>
                                            {
                                                clase.descripcion ||
                                                "—"
                                            }
                                        </td>

                                        <td>
                                            {clase.cupoMaximo}
                                        </td>

                                        {puedeAdministrar && (

                                            <td>

                                                <div className="module-toolbar__actions">

                                                    <Button
                                                        type="button"
                                                        variant="ghost"
                                                        disabled={
                                                            ocupada
                                                        }
                                                        onClick={() =>
                                                            editarClase(
                                                                clase
                                                            )
                                                        }
                                                    >
                                                        Editar
                                                    </Button>

                                                    <Button
                                                        type="button"
                                                        variant="danger"
                                                        disabled={
                                                            ocupada
                                                        }
                                                        onClick={() =>
                                                            solicitarEliminar(
                                                                clase
                                                            )
                                                        }
                                                    >
                                                        {
                                                            eliminandoId ===
                                                            clase.id
                                                                ? "Eliminando..."
                                                                : "Eliminar"
                                                        }
                                                    </Button>

                                                </div>

                                            </td>

                                        )}

                                    </tr>

                                )
                            )}

                            </tbody>

                        </table>

                    </div>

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

            )}

            <p className="catalog-note">

                {
                    puedeAdministrar
                        ? "Tienes permisos para consultar, crear, editar y eliminar clases."
                        : "Tu rol tiene acceso de consulta. Crear, editar y eliminar clases requiere ADMINISTRADOR."
                }

            </p>

            <ConfirmDialog
                open={
                    pendingDelete !== null
                }
                title="Eliminar clase"
                message={
                    pendingDelete
                        ? `¿Deseas eliminar ${pendingDelete.nombre}? Si está relacionada con horarios u otros registros, el backend puede rechazar la operación.`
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
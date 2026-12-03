import {
    useEffect,
    useMemo,
    useState
} from "react";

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

import UsuarioForm
    from "../components/UsuarioForm";

import UsuarioTable
    from "../components/UsuarioTable";

import type { InstructorApi } from "../../instructores/models/Instructor";
import type { SocioApi } from "../../socios/models/Socio";

import type { UsuarioActualizarRequest } from "../types/UsuarioActualizarRequest";
import type { UsuarioApi } from "../models/Usuario";
import type { UsuarioCrearRequest } from "../types/UsuarioCrearRequest";

import type { RolUsuario } from "../../auth/models/Auth";

import {
    instructorService
} from "../../instructores/services/instructorService";

import {
    socioService
} from "../../socios/services/socioService";

import {
    usuarioService
} from "../services/usuarioService";

import {
    isAbortError
} from "../../../shared/utils/isAbortError";

import "../../../styles/catalogos.css";
import "../../../styles/tables.css";

type FiltroEstado =
    | ""
    | "ACTIVO"
    | "INACTIVO";

type FiltroRol =
    | ""
    | RolUsuario;

function requestActualizacionEstado(
    usuario: UsuarioApi,
    activo: boolean
): UsuarioActualizarRequest {

    const datos:
        UsuarioActualizarRequest = {

        nombre:
        usuario.nombre,

        email:
        usuario.email,

        password:
            null,

        rol:
        usuario.rol,

        activo
    };

    if (
        usuario.rol ===
        "SOCIO" &&
        usuario.socioId !==
        null
    ) {

        datos.socioId =
            usuario.socioId;
    }

    if (
        usuario.rol ===
        "INSTRUCTOR" &&
        usuario.instructorId !==
        null
    ) {

        datos.instructorId =
            usuario.instructorId;
    }

    return datos;
}

export default function UsuariosPage() {

    const [
        usuarios,
        setUsuarios
    ] =
        useState<UsuarioApi[]>(
            []
        );

    const [
        socios,
        setSocios
    ] =
        useState<SocioApi[]>(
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
        cargando,
        setCargando
    ] =
        useState(true);

    const [
        cargandoDetalle,
        setCargandoDetalle
    ] =
        useState(false);

    const [
        procesandoId,
        setProcesandoId
    ] =
        useState<number | null>(
            null
        );

    const [
        usuarioEditar,
        setUsuarioEditar
    ] =
        useState<UsuarioApi | null>(
            null
        );

    const [
        mostrarFormulario,
        setMostrarFormulario
    ] =
        useState(false);

    const [
        pendingDelete,
        setPendingDelete
    ] =
        useState<UsuarioApi | null>(
            null
        );

    const [
        search,
        setSearch
    ] =
        useState("");

    const [
        filtroRol,
        setFiltroRol
    ] =
        useState<FiltroRol>(
            ""
        );

    const [
        filtroEstado,
        setFiltroEstado
    ] =
        useState<FiltroEstado>(
            ""
        );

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
        error,
        setError
    ] =
        useState("");

    const [
        mensaje,
        setMensaje
    ] =
        useState("");

    async function cargarDatos(
        signal?: AbortSignal
    ) {

        const [
            listaUsuarios,
            paginaSocios,
            paginaInstructores
        ] =
            await Promise.all([

                usuarioService.listar(
                    signal
                ),

                socioService.listar(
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

        setUsuarios(
            listaUsuarios
        );

        setSocios(
            paginaSocios.contenido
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

                await cargarDatos(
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
                            : "No se pudieron cargar los usuarios."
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

    useEffect(() => {

        setPage(
            1
        );

    }, [
        search,
        filtroRol,
        filtroEstado,
        pageSize
    ]);

    useEffect(() => {

        if (!mensaje) {
            return;
        }

        const timer =
            window.setTimeout(
                () =>
                    setMensaje(
                        ""
                    ),
                2500
            );

        return () =>
            window.clearTimeout(
                timer
            );

    }, [
        mensaje
    ]);

    const sociosPorId =
        useMemo(
            () =>
                new Map(
                    socios.map(
                        (socio) => [
                            socio.id,
                            socio
                        ]
                    )
                ),
            [socios]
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

    const usuariosFiltrados =
        useMemo(() => {

            const term =
                search
                    .trim()
                    .toLowerCase();

            return usuarios.filter(
                (usuario) => {

                    const socio =
                        usuario.socioId !==
                        null
                            ? sociosPorId.get(
                                usuario.socioId
                            )
                            : undefined;

                    const instructor =
                        usuario.instructorId !==
                        null
                            ? instructoresPorId.get(
                                usuario.instructorId
                            )
                            : undefined;

                    const texto = [

                        usuario.id,

                        usuario.nombre,

                        usuario.email,

                        usuario.rol,

                        usuario.activo
                            ? "activo"
                            : "inactivo",

                        socio?.nombre ??
                        "",

                        instructor?.nombre ??
                        ""

                    ]
                        .join(" ")
                        .toLowerCase();

                    const coincideTexto =
                        !term ||
                        texto.includes(
                            term
                        );

                    const coincideRol =
                        !filtroRol ||
                        usuario.rol ===
                        filtroRol;

                    const coincideEstado =
                        !filtroEstado ||
                        (
                            filtroEstado ===
                            "ACTIVO"
                                ? usuario.activo
                                : !usuario.activo
                        );

                    return (
                        coincideTexto &&
                        coincideRol &&
                        coincideEstado
                    );
                }
            );

        }, [
            usuarios,
            search,
            filtroRol,
            filtroEstado,
            sociosPorId,
            instructoresPorId
        ]);

    const totalPages =
        Math.max(
            1,
            Math.ceil(
                usuariosFiltrados.length /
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

    const usuariosVisibles =
        useMemo(() => {

            const inicio =
                (page - 1) *
                pageSize;

            return usuariosFiltrados
                .slice(
                    inicio,
                    inicio +
                    pageSize
                );

        }, [
            usuariosFiltrados,
            page,
            pageSize
        ]);

    async function actualizarLista() {

        try {

            setCargando(
                true
            );

            setError("");

            await cargarDatos();

            setMensaje(
                "Usuarios actualizados correctamente."
            );

        } catch (err) {

            setError(
                err instanceof Error
                    ? err.message
                    : "No se pudo actualizar la lista de usuarios."
            );

        } finally {

            setCargando(
                false
            );
        }
    }

    function nuevoUsuario() {

        setUsuarioEditar(
            null
        );

        setMostrarFormulario(
            true
        );

        setError("");
        setMensaje("");
    }

    async function editarUsuario(
        id: number
    ) {

        if (
            cargandoDetalle ||
            procesandoId !==
            null
        ) {
            return;
        }

        try {

            setCargandoDetalle(
                true
            );

            setError("");
            setMensaje("");

            const usuario =
                await usuarioService
                    .buscarPorId(
                        id
                    );

            setUsuarioEditar(
                usuario
            );

            setMostrarFormulario(
                true
            );

        } catch (err) {

            setError(
                err instanceof Error
                    ? err.message
                    : "No se pudo cargar el usuario."
            );

        } finally {

            setCargandoDetalle(
                false
            );
        }
    }

    function cancelarFormulario() {

        if (
            procesandoId !==
            null
        ) {
            return;
        }

        setUsuarioEditar(
            null
        );

        setMostrarFormulario(
            false
        );
    }

    async function guardarUsuario(
        datos:
            UsuarioCrearRequest |
            UsuarioActualizarRequest
    ) {

        setError("");

        if (
            usuarioEditar
        ) {

            const actualizado =
                await usuarioService
                    .actualizar(
                        usuarioEditar.id,
                        datos as
                            UsuarioActualizarRequest
                    );

            setUsuarios(
                (actuales) =>
                    actuales.map(
                        (usuario) =>
                            usuario.id ===
                            actualizado.id
                                ? actualizado
                                : usuario
                    )
            );

            setMensaje(
                "Usuario actualizado correctamente."
            );

        } else {

            const creado =
                await usuarioService
                    .crear(
                        datos as
                            UsuarioCrearRequest
                    );

            setUsuarios(
                (actuales) => [
                    creado,
                    ...actuales
                ]
            );

            setMensaje(
                "Usuario registrado correctamente."
            );
        }

        setUsuarioEditar(
            null
        );

        setMostrarFormulario(
            false
        );
    }

    async function cambiarActivo(
        usuario: UsuarioApi
    ) {

        setProcesandoId(
            usuario.id
        );

        setError("");
        setMensaje("");

        try {

            const actualizado =
                await usuarioService
                    .actualizar(
                        usuario.id,
                        requestActualizacionEstado(
                            usuario,
                            !usuario.activo
                        )
                    );

            setUsuarios(
                (actuales) =>
                    actuales.map(
                        (item) =>
                            item.id ===
                            actualizado.id
                                ? actualizado
                                : item
                    )
            );

            setMensaje(
                actualizado.activo
                    ? "Usuario activado correctamente."
                    : "Usuario desactivado correctamente."
            );

        } catch (err) {

            setError(
                err instanceof Error
                    ? err.message
                    : "No se pudo cambiar el estado del usuario."
            );

        } finally {

            setProcesandoId(
                null
            );
        }
    }

    async function confirmarEliminar() {

        if (
            !pendingDelete
        ) {
            return;
        }

        const usuario =
            pendingDelete;

        setProcesandoId(
            usuario.id
        );

        setError("");
        setMensaje("");

        try {

            await usuarioService
                .eliminar(
                    usuario.id
                );

            /*
             * DELETE es lógico.
             *
             * Volvemos a listar para
             * comprobar el estado real
             * devuelto por el backend.
             */
            const lista =
                await usuarioService
                    .listar();

            setUsuarios(
                lista
            );

            setPendingDelete(
                null
            );

            setMensaje(
                "Usuario eliminado lógicamente. Ahora figura como INACTIVO."
            );

        } catch (err) {

            setError(
                err instanceof Error
                    ? err.message
                    : "No se pudo eliminar el usuario."
            );

        } finally {

            setProcesandoId(
                null
            );
        }
    }

    return (
        <section className="catalog-page module-page">

            <header className="catalog-header">

                <div>

                    <h1>
                        Gestión de Usuarios
                    </h1>

                    <p>
                        Administración de cuentas,
                        roles, perfiles asociados y
                        estado de acceso.
                    </p>

                </div>

                <div className="catalog-actions">

                    <Button
                        type="button"
                        variant="secondary"
                        disabled={
                            cargando ||
                            cargandoDetalle ||
                            procesandoId !==
                            null
                        }
                        onClick={() =>
                            void actualizarLista()
                        }
                    >
                        Actualizar lista
                    </Button>

                    <Button
                        type="button"
                        disabled={
                            cargando ||
                            cargandoDetalle ||
                            procesandoId !==
                            null
                        }
                        onClick={
                            nuevoUsuario
                        }
                    >
                        + Nuevo usuario
                    </Button>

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

            {cargandoDetalle && (

                <p>
                    Cargando detalle del usuario...
                </p>

            )}

            {mostrarFormulario && (

                <UsuarioForm
                    key={
                        usuarioEditar?.id ??
                        "nuevo"
                    }
                    socios={
                        socios
                    }
                    instructores={
                        instructores
                    }
                    usuarioEditar={
                        usuarioEditar
                    }
                    onGuardar={
                        guardarUsuario
                    }
                    onCancelar={
                        cancelarFormulario
                    }
                />

            )}

            <section className="filter-panel">

                <div className="filter-panel__grid">

                    <SearchInput
                        label="Buscar usuario"
                        value={
                            search
                        }
                        placeholder={
                            "Nombre, correo, rol o perfil"
                        }
                        onChange={
                            setSearch
                        }
                    />

                    <SelectFilter
                        label="Rol"
                        value={
                            filtroRol
                        }
                        options={[
                            {
                                value: "",
                                label:
                                    "Todos los roles"
                            },
                            {
                                value:
                                    "ADMINISTRADOR",
                                label:
                                    "ADMINISTRADOR"
                            },
                            {
                                value:
                                    "RECEPCION",
                                label:
                                    "RECEPCION"
                            },
                            {
                                value:
                                    "INSTRUCTOR",
                                label:
                                    "INSTRUCTOR"
                            },
                            {
                                value:
                                    "SOCIO",
                                label:
                                    "SOCIO"
                            }
                        ]}
                        onChange={
                            (value) =>
                                setFiltroRol(
                                    value as
                                        FiltroRol
                                )
                        }
                    />

                    <SelectFilter
                        label="Estado"
                        value={
                            filtroEstado
                        }
                        options={[
                            {
                                value: "",
                                label: "Todos"
                            },
                            {
                                value:
                                    "ACTIVO",
                                label:
                                    "ACTIVO"
                            },
                            {
                                value:
                                    "INACTIVO",
                                label:
                                    "INACTIVO"
                            }
                        ]}
                        onChange={
                            (value) =>
                                setFiltroEstado(
                                    value as
                                        FiltroEstado
                                )
                        }
                    />

                    <SelectFilter
                        label="Registros por página"
                        value={
                            String(
                                pageSize
                            )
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
                                    Number(
                                        value
                                    )
                                )
                        }
                    />

                </div>

            </section>

            <p className="results-summary">

                Mostrando{" "}
                {usuariosVisibles.length}
                {" "}de{" "}
                {usuariosFiltrados.length}
                {" "}resultado(s).

            </p>

            {cargando ? (

                <p>
                    Cargando usuarios...
                </p>

            ) : usuariosFiltrados.length ===
            0 ? (

                <EmptyState
                    title="No se encontraron usuarios"
                    description={
                        "No existen cuentas que coincidan con los filtros seleccionados."
                    }
                />

            ) : (

                <>

                    <UsuarioTable
                        usuarios={
                            usuariosVisibles
                        }
                        socios={
                            socios
                        }
                        instructores={
                            instructores
                        }
                        procesandoId={
                            procesandoId
                        }
                        cargandoDetalle={
                            cargandoDetalle
                        }
                        onEditar={
                            (id) =>
                                void editarUsuario(
                                    id
                                )
                        }
                        onCambiarActivo={
                            (usuario) =>
                                void cambiarActivo(
                                    usuario
                                )
                        }
                        onEliminar={
                            setPendingDelete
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

            )}

            <p className="catalog-note">

                DELETE de usuario es lógico:
                la cuenta permanece registrada y
                pasa a estado INACTIVO.

                Una cuenta inactiva puede volver
                a activarse mediante PUT.

            </p>

            <ConfirmDialog
                open={
                    pendingDelete !==
                    null
                }
                title="Eliminar usuario"
                message={
                    pendingDelete
                        ? `¿Deseas eliminar lógicamente a ${pendingDelete.nombre}? La cuenta no desaparecerá: quedará INACTIVA.`
                        : ""
                }
                confirmLabel="Eliminar"
                confirming={
                    procesandoId !==
                    null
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
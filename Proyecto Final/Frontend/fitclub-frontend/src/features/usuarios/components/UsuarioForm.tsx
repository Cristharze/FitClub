import {
    useEffect,
    useState
} from "react";

import type {
    FormEvent
} from "react";

import type { InstructorApi } from "../../instructores/models/Instructor";
import type { SocioApi } from "../../socios/models/Socio";

import type { UsuarioActualizarRequest } from "../types/UsuarioActualizarRequest";
import type { UsuarioApi } from "../models/Usuario";
import type { UsuarioCrearRequest } from "../types/UsuarioCrearRequest";

import type { RolUsuario } from "../../auth/models/Auth";

import "../../../styles/forms.css";

interface UsuarioFormProps {
    socios: SocioApi[];
    instructores: InstructorApi[];

    usuarioEditar?:
        UsuarioApi | null;

    onGuardar: (
        datos:
            UsuarioCrearRequest |
            UsuarioActualizarRequest
    ) => Promise<void>;

    onCancelar:
        () => void;
}

const ROLES:
    readonly RolUsuario[] = [
    "ADMINISTRADOR",
    "RECEPCION",
    "INSTRUCTOR",
    "SOCIO"
];

export default function UsuarioForm({
                                        socios,
                                        instructores,
                                        usuarioEditar = null,
                                        onGuardar,
                                        onCancelar
                                    }: UsuarioFormProps) {

    const [
        nombre,
        setNombre
    ] = useState("");

    const [
        email,
        setEmail
    ] = useState("");

    const [
        password,
        setPassword
    ] = useState("");

    const [
        rol,
        setRol
    ] =
        useState<RolUsuario>(
            "SOCIO"
        );

    const [
        activo,
        setActivo
    ] = useState(true);

    const [
        socioId,
        setSocioId
    ] = useState("");

    const [
        instructorId,
        setInstructorId
    ] = useState("");

    const [
        error,
        setError
    ] = useState("");

    const [
        guardando,
        setGuardando
    ] = useState(false);

    useEffect(() => {

        if (usuarioEditar) {

            setNombre(
                usuarioEditar.nombre
            );

            setEmail(
                usuarioEditar.email
            );

            setPassword("");

            setRol(
                usuarioEditar.rol
            );

            setActivo(
                usuarioEditar.activo
            );

            setSocioId(
                usuarioEditar.socioId !== null
                    ? String(
                        usuarioEditar.socioId
                    )
                    : ""
            );

            setInstructorId(
                usuarioEditar.instructorId !== null
                    ? String(
                        usuarioEditar.instructorId
                    )
                    : ""
            );

        } else {

            setNombre("");
            setEmail("");
            setPassword("");
            setRol("SOCIO");
            setActivo(true);
            setSocioId("");
            setInstructorId("");
        }

        setError("");

    }, [
        usuarioEditar
    ]);

    function cambiarRol(
        nuevoRol: RolUsuario
    ) {

        setRol(
            nuevoRol
        );

        setError("");

        if (
            nuevoRol !==
            "SOCIO"
        ) {
            setSocioId("");
        }

        if (
            nuevoRol !==
            "INSTRUCTOR"
        ) {
            setInstructorId("");
        }
    }

    async function guardar(
        evento:
        FormEvent<HTMLFormElement>
    ) {

        evento.preventDefault();

        const nombreLimpio =
            nombre.trim();

        const emailLimpio =
            email.trim();

        const passwordLimpio =
            password.trim();

        if (
            !nombreLimpio ||
            !emailLimpio
        ) {

            setError(
                "Nombre y correo son obligatorios."
            );

            return;
        }

        if (
            !usuarioEditar &&
            passwordLimpio.length <
            8
        ) {

            setError(
                "La contraseña debe tener al menos 8 caracteres."
            );

            return;
        }

        if (
            usuarioEditar &&
            passwordLimpio &&
            passwordLimpio.length <
            8
        ) {

            setError(
                "La nueva contraseña debe tener al menos 8 caracteres."
            );

            return;
        }

        if (
            rol === "SOCIO" &&
            !socioId
        ) {

            setError(
                "Selecciona el socio asociado."
            );

            return;
        }

        if (
            rol === "INSTRUCTOR" &&
            !instructorId
        ) {

            setError(
                "Selecciona el instructor asociado."
            );

            return;
        }

        setError("");

        setGuardando(
            true
        );

        try {

            if (
                usuarioEditar
            ) {

                const datos:
                    UsuarioActualizarRequest = {

                    nombre:
                    nombreLimpio,

                    email:
                    emailLimpio,

                    /*
                     * El DTO Java tiene
                     * @Size(min = 8).
                     *
                     * En edición enviamos null
                     * si no se escribió una
                     * contraseña nueva.
                     */
                    password:
                        passwordLimpio ||
                        null,

                    rol,

                    activo
                };

                if (
                    rol ===
                    "SOCIO"
                ) {

                    datos.socioId =
                        Number(
                            socioId
                        );
                }

                if (
                    rol ===
                    "INSTRUCTOR"
                ) {

                    datos.instructorId =
                        Number(
                            instructorId
                        );
                }

                await onGuardar(
                    datos
                );

            } else {

                const datos:
                    UsuarioCrearRequest = {

                    nombre:
                    nombreLimpio,

                    email:
                    emailLimpio,

                    password:
                    passwordLimpio,

                    rol
                };

                if (
                    rol ===
                    "SOCIO"
                ) {

                    datos.socioId =
                        Number(
                            socioId
                        );
                }

                if (
                    rol ===
                    "INSTRUCTOR"
                ) {

                    datos.instructorId =
                        Number(
                            instructorId
                        );
                }

                await onGuardar(
                    datos
                );
            }

        } catch (err) {

            setError(
                err instanceof Error
                    ? err.message
                    : "No se pudo guardar el usuario."
            );

        } finally {

            setGuardando(
                false
            );
        }
    }

    return (
        <section className="entity-form">

            <h2>

                {
                    usuarioEditar
                        ? `Editar usuario #${usuarioEditar.id}`
                        : "Registrar usuario"
                }

            </h2>

            <form
                onSubmit={
                    guardar
                }
                noValidate
            >

                <div className="form-grid">

                    <div className="form-field">

                        <label
                            htmlFor="usuario-nombre"
                        >
                            Nombre *
                        </label>

                        <input
                            id="usuario-nombre"
                            type="text"
                            value={
                                nombre
                            }
                            disabled={
                                guardando
                            }
                            onChange={(e) => {

                                setNombre(
                                    e.target.value
                                );

                                setError("");
                            }}
                        />

                    </div>

                    <div className="form-field">

                        <label
                            htmlFor="usuario-email"
                        >
                            Correo *
                        </label>

                        <input
                            id="usuario-email"
                            type="email"
                            value={
                                email
                            }
                            disabled={
                                guardando
                            }
                            onChange={(e) => {

                                setEmail(
                                    e.target.value
                                );

                                setError("");
                            }}
                        />

                    </div>

                    <div className="form-field">

                        <label
                            htmlFor="usuario-password"
                        >

                            {
                                usuarioEditar
                                    ? "Nueva contraseña"
                                    : "Contraseña *"
                            }

                        </label>

                        <input
                            id="usuario-password"
                            type="password"
                            value={
                                password
                            }
                            disabled={
                                guardando
                            }
                            placeholder={
                                usuarioEditar
                                    ? "Vacío = conservar contraseña"
                                    : "Mínimo 8 caracteres"
                            }
                            onChange={(e) => {

                                setPassword(
                                    e.target.value
                                );

                                setError("");
                            }}
                        />

                    </div>

                    <div className="form-field">

                        <label
                            htmlFor="usuario-rol"
                        >
                            Rol *
                        </label>

                        <select
                            id="usuario-rol"
                            value={
                                rol
                            }
                            disabled={
                                guardando
                            }
                            onChange={(e) =>
                                cambiarRol(
                                    e.target.value as
                                        RolUsuario
                                )
                            }
                        >

                            {ROLES.map(
                                (item) => (

                                    <option
                                        key={
                                            item
                                        }
                                        value={
                                            item
                                        }
                                    >
                                        {item}
                                    </option>

                                )
                            )}

                        </select>

                    </div>

                    {
                        rol ===
                        "SOCIO" && (

                            <div className="form-field">

                                <label
                                    htmlFor="usuario-socio"
                                >
                                    Socio asociado *
                                </label>

                                <select
                                    id="usuario-socio"
                                    value={
                                        socioId
                                    }
                                    disabled={
                                        guardando
                                    }
                                    onChange={(e) => {

                                        setSocioId(
                                            e.target.value
                                        );

                                        setError("");
                                    }}
                                >

                                    <option value="">
                                        Seleccionar socio
                                    </option>

                                    {socios.map(
                                        (socio) => (

                                            <option
                                                key={
                                                    socio.id
                                                }
                                                value={
                                                    socio.id
                                                }
                                            >

                                                {socio.nombre}
                                                {" — "}
                                                {socio.email}

                                            </option>

                                        )
                                    )}

                                </select>

                            </div>

                        )
                    }

                    {
                        rol ===
                        "INSTRUCTOR" && (

                            <div className="form-field">

                                <label
                                    htmlFor="usuario-instructor"
                                >
                                    Instructor asociado *
                                </label>

                                <select
                                    id="usuario-instructor"
                                    value={
                                        instructorId
                                    }
                                    disabled={
                                        guardando
                                    }
                                    onChange={(e) => {

                                        setInstructorId(
                                            e.target.value
                                        );

                                        setError("");
                                    }}
                                >

                                    <option value="">
                                        Seleccionar instructor
                                    </option>

                                    {instructores.map(
                                        (instructor) => (

                                            <option
                                                key={
                                                    instructor.id
                                                }
                                                value={
                                                    instructor.id
                                                }
                                            >

                                                {instructor.nombre}
                                                {" — "}
                                                {instructor.email}

                                            </option>

                                        )
                                    )}

                                </select>

                            </div>

                        )
                    }

                    {
                        usuarioEditar && (

                            <div className="form-field">

                                <label
                                    htmlFor="usuario-activo"
                                >
                                    Estado *
                                </label>

                                <select
                                    id="usuario-activo"
                                    value={
                                        activo
                                            ? "true"
                                            : "false"
                                    }
                                    disabled={
                                        guardando
                                    }
                                    onChange={(e) =>
                                        setActivo(
                                            e.target.value ===
                                            "true"
                                        )
                                    }
                                >

                                    <option value="true">
                                        ACTIVO
                                    </option>

                                    <option value="false">
                                        INACTIVO
                                    </option>

                                </select>

                            </div>

                        )
                    }

                </div>

                {error && (

                    <p
                        className="field-error"
                        role="alert"
                    >
                        {error}
                    </p>

                )}

                <div className="form-actions">

                    <button
                        type="button"
                        className="btn-secondary"
                        disabled={
                            guardando
                        }
                        onClick={
                            onCancelar
                        }
                    >
                        Cancelar
                    </button>

                    <button
                        type="submit"
                        className="btn-primary"
                        disabled={
                            guardando
                        }
                    >

                        {
                            guardando
                                ? "Guardando..."
                                : usuarioEditar
                                    ? "Guardar cambios"
                                    : "Guardar usuario"
                        }

                    </button>

                </div>

            </form>

        </section>
    );
}
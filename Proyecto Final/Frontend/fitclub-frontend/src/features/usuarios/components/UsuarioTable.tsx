import {
    useMemo
} from "react";

import type { InstructorApi } from "../../instructores/models/Instructor";
import type { SocioApi } from "../../socios/models/Socio";

import type {
    UsuarioApi
} from "../models/Usuario";

import {
    Button
} from "../../../components/ui/Button";

import {
    StatusBadge
} from "../../../components/ui/StatusBadge";

interface UsuarioTableProps {
    usuarios:
        UsuarioApi[];

    socios:
        SocioApi[];

    instructores:
        InstructorApi[];

    procesandoId:
        number | null;

    cargandoDetalle:
        boolean;

    onEditar:
        (id: number) => void;

    onCambiarActivo:
        (usuario: UsuarioApi) => void;

    onEliminar:
        (usuario: UsuarioApi) => void;
}

export default function UsuarioTable({
                                         usuarios,
                                         socios,
                                         instructores,
                                         procesandoId,
                                         cargandoDetalle,
                                         onEditar,
                                         onCambiarActivo,
                                         onEliminar
                                     }: UsuarioTableProps) {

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

    return (
        <div className="table-wrapper">

            <table className="fitclub-table">

                <thead>

                <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Correo</th>
                    <th>Rol</th>
                    <th>Estado</th>
                    <th>Perfil asociado</th>
                    <th>Acciones</th>
                </tr>

                </thead>

                <tbody>

                {usuarios.map(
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

                        const perfil =
                            usuario.rol ===
                            "SOCIO"
                                ? socio
                                    ? `${socio.nombre} (Socio #${socio.id})`
                                    : usuario.socioId !== null
                                        ? `Socio #${usuario.socioId}`
                                        : "—"

                                : usuario.rol ===
                                "INSTRUCTOR"

                                    ? instructor
                                        ? `${instructor.nombre} (Instructor #${instructor.id})`
                                        : usuario.instructorId !== null
                                            ? `Instructor #${usuario.instructorId}`
                                            : "—"

                                    : "Sin perfil asociado";

                        return (
                            <tr
                                key={
                                    usuario.id
                                }
                            >

                                <td>
                                    {usuario.id}
                                </td>

                                <td>
                                    {usuario.nombre}
                                </td>

                                <td>
                                    {usuario.email}
                                </td>

                                <td>
                                    {usuario.rol}
                                </td>

                                <td>

                                    <StatusBadge
                                        label={
                                            usuario.activo
                                                ? "ACTIVO"
                                                : "INACTIVO"
                                        }
                                        tone={
                                            usuario.activo
                                                ? "success"
                                                : "neutral"
                                        }
                                    />

                                </td>

                                <td>
                                    {perfil}
                                </td>

                                <td>

                                    <div className="module-toolbar__actions">

                                        <Button
                                            type="button"
                                            variant="ghost"
                                            disabled={
                                                cargandoDetalle ||
                                                procesandoId !==
                                                null
                                            }
                                            onClick={() =>
                                                onEditar(
                                                    usuario.id
                                                )
                                            }
                                        >
                                            Editar
                                        </Button>

                                        <Button
                                            type="button"
                                            variant="secondary"
                                            disabled={
                                                cargandoDetalle ||
                                                procesandoId !==
                                                null
                                            }
                                            onClick={() =>
                                                onCambiarActivo(
                                                    usuario
                                                )
                                            }
                                        >

                                            {
                                                procesandoId ===
                                                usuario.id
                                                    ? "Procesando..."
                                                    : usuario.activo
                                                        ? "Desactivar"
                                                        : "Activar"
                                            }

                                        </Button>

                                        {usuario.activo && (

                                            <Button
                                                type="button"
                                                variant="danger"
                                                disabled={
                                                    cargandoDetalle ||
                                                    procesandoId !==
                                                    null
                                                }
                                                onClick={() =>
                                                    onEliminar(
                                                        usuario
                                                    )
                                                }
                                            >
                                                Eliminar
                                            </Button>

                                        )}

                                    </div>

                                </td>

                            </tr>
                        );
                    }
                )}

                </tbody>

            </table>

        </div>
    );
}
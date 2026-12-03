import {
    useMemo
} from "react";

import type { ClaseApi } from "../../clases/models/Clase";
import type { HorarioApi } from "../models/Horario";
import type { InstructorApi } from "../../instructores/models/Instructor";

import {
    Button
} from "../../../components/ui/Button";

interface HorarioTableProps {
    horarios: HorarioApi[];
    clases: ClaseApi[];
    instructores: InstructorApi[];

    puedeEditar: boolean;
    puedeEliminar: boolean;

    onEditar:
        (id: number) => void;

    onEliminar:
        (horario: HorarioApi) => void;

    cargandoDetalle: boolean;

    eliminandoId:
        number | null;
}

export default function HorarioTable({
                                         horarios,
                                         clases,
                                         instructores,
                                         puedeEditar,
                                         puedeEliminar,
                                         onEditar,
                                         onEliminar,
                                         cargandoDetalle,
                                         eliminandoId
                                     }: HorarioTableProps) {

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

    return (
        <div className="horarios-table-wrapper">

            <table className="horarios-table">

                <thead>

                <tr>

                    <th>ID</th>
                    <th>Clase</th>
                    <th>Instructor</th>
                    <th>Fecha</th>
                    <th>Inicio</th>
                    <th>Fin</th>

                    {
                        (
                            puedeEditar ||
                            puedeEliminar
                        ) && (
                            <th>
                                Acciones
                            </th>
                        )
                    }

                </tr>

                </thead>

                <tbody>

                {horarios.map(
                    (horario) => {

                        const clase =
                            clasesPorId.get(
                                horario.claseId
                            );

                        const instructor =
                            instructoresPorId.get(
                                horario.instructorId
                            );

                        return (
                            <tr
                                key={
                                    horario.id
                                }
                            >

                                <td>
                                    {horario.id}
                                </td>

                                <td>

                                    {
                                        clase?.nombre ??
                                        `Clase #${horario.claseId}`
                                    }

                                </td>

                                <td>

                                    {
                                        instructor?.nombre ??
                                        `Instructor #${horario.instructorId}`
                                    }

                                </td>

                                <td>
                                    {horario.fecha}
                                </td>

                                <td>
                                    {horario.horaInicio}
                                </td>

                                <td>
                                    {horario.horaFin}
                                </td>

                                {
                                    (
                                        puedeEditar ||
                                        puedeEliminar
                                    ) && (

                                        <td>

                                            <div className="module-toolbar__actions">

                                                {puedeEditar && (

                                                    <Button
                                                        type="button"
                                                        variant="ghost"
                                                        disabled={
                                                            cargandoDetalle ||
                                                            eliminandoId !== null
                                                        }
                                                        onClick={() =>
                                                            onEditar(
                                                                horario.id
                                                            )
                                                        }
                                                    >
                                                        Editar
                                                    </Button>

                                                )}

                                                {puedeEliminar && (

                                                    <Button
                                                        type="button"
                                                        variant="danger"
                                                        disabled={
                                                            cargandoDetalle ||
                                                            eliminandoId !== null
                                                        }
                                                        onClick={() =>
                                                            onEliminar(
                                                                horario
                                                            )
                                                        }
                                                    >

                                                        {
                                                            eliminandoId ===
                                                            horario.id
                                                                ? "Eliminando..."
                                                                : "Eliminar"
                                                        }

                                                    </Button>

                                                )}

                                            </div>

                                        </td>

                                    )
                                }

                            </tr>
                        );
                    }
                )}

                </tbody>

            </table>

        </div>
    );
}
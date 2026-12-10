import type { ClaseFormData } from "../types/ClaseFormData";

export function validarClase(datos: ClaseFormData): string {
    if (!datos.nombre.trim()) {
        return "El nombre de la clase es obligatorio.";
    }

    const cupoMaximo = Number(datos.cupoMaximo);
    if (!datos.cupoMaximo.trim() || !Number.isInteger(cupoMaximo) || cupoMaximo <= 0) {
        return "El cupo máximo debe ser un entero mayor a 0.";
    }

    return "";
}

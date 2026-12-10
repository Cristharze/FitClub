import type { PlanFormData } from "../types/PlanFormData";

export function validarPlan(datos: PlanFormData): string {
    if (!datos.nombre.trim()) {
        return "El nombre del plan es obligatorio.";
    }

    const precio = Number(datos.precio);
    if (!datos.precio.trim() || !Number.isFinite(precio) || precio <= 0) {
        return "El precio debe ser mayor a 0.";
    }

    const duracionDias = Number(datos.duracionDias);
    if (!datos.duracionDias.trim() || !Number.isInteger(duracionDias) || duracionDias <= 0) {
        return "La duración debe ser un número entero mayor a 0.";
    }

    return "";
}

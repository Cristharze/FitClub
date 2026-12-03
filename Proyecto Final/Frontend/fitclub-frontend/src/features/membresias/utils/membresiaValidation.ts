import type { Plan } from "../../planes/models/Plan";
import type { SocioApi } from "../../socios/models/Socio";
import type { MembresiaFormData } from "../types/MembresiaFormData";

export function validarMembresia(
    datos: MembresiaFormData,
    socios: SocioApi[],
    planes: Plan[],
): string {
    if (!datos.socioId || !datos.planId || !datos.fechaInicio) {
        return "Todos los campos son obligatorios.";
    }

    const socioId = Number(datos.socioId);
    const planId = Number(datos.planId);

    if (!Number.isInteger(socioId) || !socios.some((socio) => socio.id === socioId)) {
        return "Selecciona un socio válido.";
    }

    if (!Number.isInteger(planId) || !planes.some((plan) => plan.id === planId)) {
        return "Selecciona un plan válido.";
    }

    return "";
}

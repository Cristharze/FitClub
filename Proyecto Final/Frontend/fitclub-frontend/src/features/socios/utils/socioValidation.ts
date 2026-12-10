import type { SocioFormData } from "../types/SocioFormData";

export type SocioFormErrors = Partial<Record<keyof SocioFormData, string>>;

export function validarSocio(datos: SocioFormData): SocioFormErrors {
    const errores: SocioFormErrors = {};

    if (!datos.nombre.trim()) {
        errores.nombre = "El nombre es obligatorio.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.email.trim())) {
        errores.email = "Ingresa un correo válido.";
    }

    if (!/^\d{7,10}$/.test(datos.telefono.trim())) {
        errores.telefono = "El teléfono debe tener de 7 a 10 dígitos.";
    }

    return errores;
}

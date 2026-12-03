import type { SocioApi } from "../models/Socio";



export type SocioRequest = Pick<
    SocioApi,
    "nombre" | "email" | "telefono"
>;


import type { Membresia, Socio } from '../models/fitclub';

/** Contrato: dice QUE se puede pedir, no COMO. No depende de fetch ni de Android. */
export interface FitClubRepository {
  listarSocios(): Promise<Socio[]>;
  buscarSocio(id: number): Promise<Socio | null>;
  listarMembresias(socioId?: number): Promise<Membresia[]>;
}

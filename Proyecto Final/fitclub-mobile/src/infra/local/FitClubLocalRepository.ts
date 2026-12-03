import { MEMBRESIAS, SOCIOS } from '../../data/demoData';
import type { FitClubRepository } from '../../domain/contracts';
import { membresiasDe } from '../../domain/reglas';
import type { Membresia, Socio } from '../../models/fitclub';

/**
 * Implementacion local del contrato, con los datos de demostracion.
 * No ve los cambios hechos en pantalla (esos viven en el reducer).
 * Otra implementacion podra usar HTTP sin cambiar el contrato.
 */
export class FitClubLocalRepository implements FitClubRepository {
  async listarSocios(): Promise<Socio[]> {
    return [...SOCIOS];
  }

  async buscarSocio(id: number): Promise<Socio | null> {
    return SOCIOS.find((s) => s.id === id) ?? null;
  }

  async listarMembresias(socioId?: number): Promise<Membresia[]> {
    return socioId === undefined ? [...MEMBRESIAS] : membresiasDe(socioId, MEMBRESIAS);
  }
}

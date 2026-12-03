import { useMemo } from 'react';
import { puedeEliminarSocio } from '../domain/reglas';
import { useFitClub } from '../state/FitClubContext';

/** Hook de presentacion: indicadores calculados a partir del estado actual. */
export function useFitClubStats() {
  const { socios, membresias } = useFitClub();
  return useMemo(
    () => ({
      socios: socios.length,
      membresias: membresias.length,
      sinMembresias: socios.filter((s) => puedeEliminarSocio(s.id, membresias)).length,
    }),
    [socios, membresias],
  );
}

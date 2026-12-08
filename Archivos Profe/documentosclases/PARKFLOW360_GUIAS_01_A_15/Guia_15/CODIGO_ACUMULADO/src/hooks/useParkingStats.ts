import { useMemo } from 'react';
import { useParking } from '../state/ParkingContext';
/** Hook de presentación: no cambia el dominio ni consulta la red. */
export function useParkingStats() {
  const { clientes, vehiculos } = useParking();
  return useMemo(() => ({
    clientes: clientes.length,
    vehiculos: vehiculos.length,
    sinVehiculos: clientes.filter(c => !vehiculos.some(v => v.clienteId === c.id)).length,
  }), [clientes, vehiculos]);
}

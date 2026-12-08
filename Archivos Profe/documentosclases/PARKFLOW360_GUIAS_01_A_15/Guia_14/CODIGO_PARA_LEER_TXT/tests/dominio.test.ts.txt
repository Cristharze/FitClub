import { describe, it, expect } from 'vitest';
import { clienteExiste, placaOcupada, puedeEliminarCliente, vehiculosDe } from '../src/domain/parkingRules';
import { CLIENTES, VEHICULOS } from '../src/data/demoData';
import { parkingReducer, initialParkingState, siguienteId } from '../src/state/parkingReducer';
describe('Relación Cliente - Vehículo', () => {
  it('Ana tiene dos vehículos', () => expect(vehiculosDe(1, VEHICULOS)).toHaveLength(2));
  it('Diego no tiene vehículos', () => expect(vehiculosDe(4, VEHICULOS)).toHaveLength(0));
  it('no se elimina Ana porque tiene vehículos', () => expect(puedeEliminarCliente(1, VEHICULOS)).toBe(false));
  it('sí se puede eliminar a Diego', () => expect(puedeEliminarCliente(4, VEHICULOS)).toBe(true));
  it('placa repetida detectada', () => expect(placaOcupada('SCZ-1234', VEHICULOS)).toBe(true));
  it('solo acepta clientes existentes', () => expect(clienteExiste(88, CLIENTES)).toBe(false));
  it('genera ID consecutivo local', () => expect(siguienteId(CLIENTES)).toBe(5));
  it('reducer no permite eliminar padre con hijos', () => {
    const estado = parkingReducer(initialParkingState, { type: 'CLIENTE_ELIMINAR', id: 1 });
    expect(estado.clientes).toHaveLength(4);
  });
  it('reducer sí elimina cliente sin hijos', () => {
    const estado = parkingReducer(initialParkingState, { type: 'CLIENTE_ELIMINAR', id: 4 });
    expect(estado.clientes).toHaveLength(3);
  });
});

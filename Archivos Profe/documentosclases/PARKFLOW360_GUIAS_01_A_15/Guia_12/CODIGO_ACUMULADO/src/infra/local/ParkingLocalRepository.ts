import type { ParkingRepository } from '../../domain/contracts';
import type { Cliente, Vehiculo } from '../../models/parking';
import { CLIENTES, VEHICULOS } from '../../data/demoData';
/** Adaptador de ejemplo: otra implementación podrá usar HTTP. */
export class ParkingLocalRepository implements ParkingRepository {
  async listarClientes(): Promise<Cliente[]> { return [...CLIENTES]; }
  async buscarCliente(id: number): Promise<Cliente | null> {
    return CLIENTES.find(c => c.id === id) ?? null;
  }
  async listarVehiculos(clienteId?: number): Promise<Vehiculo[]> {
    return [...VEHICULOS].filter(v => clienteId === undefined || v.clienteId === clienteId);
  }
}

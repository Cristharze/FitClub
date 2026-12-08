import type { Cliente, Vehiculo } from '../models/parking';
/** Este contrato NO depende de fetch, Expo, PostgreSQL ni Android. */
export interface ParkingRepository {
  listarClientes(): Promise<Cliente[]>;
  buscarCliente(id: number): Promise<Cliente | null>;
  listarVehiculos(clienteId?: number): Promise<Vehiculo[]>;
}

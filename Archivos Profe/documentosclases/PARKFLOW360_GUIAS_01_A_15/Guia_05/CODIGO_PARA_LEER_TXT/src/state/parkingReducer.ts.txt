import { CLIENTES, VEHICULOS } from '../data/demoData';
import type { Cliente, Vehiculo } from '../models/parking';
export type ParkingState = { clientes: Cliente[]; vehiculos: Vehiculo[] };
export type ParkingAction =
  | { type: 'CLIENTE_CREAR'; payload: Cliente }
  | { type: 'CLIENTE_EDITAR'; payload: Cliente }
  | { type: 'CLIENTE_ELIMINAR'; id: number }
  | { type: 'VEHICULO_CREAR'; payload: Vehiculo }
  | { type: 'VEHICULO_EDITAR'; payload: Vehiculo }
  | { type: 'VEHICULO_ELIMINAR'; id: number };
export const initialParkingState: ParkingState = { clientes: [...CLIENTES], vehiculos: [...VEHICULOS] };
/** No modificamos el arreglo original: React requiere inmutabilidad. */
export function parkingReducer(state: ParkingState, action: ParkingAction): ParkingState {
  switch (action.type) {
    case 'CLIENTE_CREAR':
      if (state.clientes.some(c => c.id === action.payload.id)) return state;
      return { ...state, clientes: [...state.clientes, action.payload] };
    case 'CLIENTE_EDITAR':
      return { ...state, clientes: state.clientes.map(c => c.id === action.payload.id ? action.payload : c) };
    case 'CLIENTE_ELIMINAR':
      // Regla 1:N: si el cliente tiene vehículos, se impide borrarlo.
      if (state.vehiculos.some(v => v.clienteId === action.id)) return state;
      return { ...state, clientes: state.clientes.filter(c => c.id !== action.id) };
    case 'VEHICULO_CREAR':
      if (!state.clientes.some(c => c.id === action.payload.clienteId)) return state;
      if (state.vehiculos.some(v => v.id === action.payload.id || v.placa === action.payload.placa)) return state;
      return { ...state, vehiculos: [...state.vehiculos, action.payload] };
    case 'VEHICULO_EDITAR':
      if (!state.clientes.some(c => c.id === action.payload.clienteId)) return state;
      if (state.vehiculos.some(v => v.id !== action.payload.id && v.placa === action.payload.placa)) return state;
      return { ...state, vehiculos: state.vehiculos.map(v => v.id === action.payload.id ? action.payload : v) };
    case 'VEHICULO_ELIMINAR':
      return { ...state, vehiculos: state.vehiculos.filter(v => v.id !== action.id) };
  }
}
export const siguienteId = (registros: readonly { id: number }[]): number =>
  Math.max(0, ...registros.map(r => r.id)) + 1;

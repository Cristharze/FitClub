import { MEMBRESIAS, SOCIOS } from '../data/demoData';
import { sePuedeModificar } from '../domain/membresias';
import { correoEnUso, puedeEliminarSocio, socioExiste } from '../domain/reglas';
import type { Membresia, Socio } from '../models/fitclub';

export type FitClubState = { socios: readonly Socio[]; membresias: readonly Membresia[] };

export type FitClubAction =
  | { type: 'SOCIO_CREAR'; payload: Socio }
  | { type: 'SOCIO_EDITAR'; payload: Socio }
  | { type: 'SOCIO_ELIMINAR'; id: number }
  | { type: 'MEMBRESIA_CREAR'; payload: Membresia }
  | { type: 'MEMBRESIA_EDITAR'; payload: Membresia }
  | { type: 'MEMBRESIA_CANCELAR'; id: number };

export const estadoInicial: FitClubState = { socios: SOCIOS, membresias: MEMBRESIAS };

export const siguienteId = (registros: readonly { id: number }[]): number =>
  Math.max(0, ...registros.map((r) => r.id)) + 1;

/** Funcion pura: nunca modifica el estado recibido, devuelve uno nuevo. */
export function fitclubReducer(state: FitClubState, action: FitClubAction): FitClubState {
  switch (action.type) {
    case 'SOCIO_CREAR': {
      const { id, email } = action.payload;
      if (state.socios.some((s) => s.id === id) || correoEnUso(state.socios, email)) return state;
      return { ...state, socios: [...state.socios, action.payload] };
    }
    case 'SOCIO_EDITAR': {
      const { id, email } = action.payload;
      if (correoEnUso(state.socios, email, id)) return state;
      return { ...state, socios: state.socios.map((s) => (s.id === id ? action.payload : s)) };
    }
    case 'SOCIO_ELIMINAR':
      // Relacion 1:N: un socio con membresias no se puede borrar.
      if (!puedeEliminarSocio(action.id, state.membresias)) return state;
      return { ...state, socios: state.socios.filter((s) => s.id !== action.id) };
    case 'MEMBRESIA_CREAR': {
      const { id, socioId } = action.payload;
      // La membresia nunca puede apuntar a un socio inexistente.
      if (state.membresias.some((m) => m.id === id) || !socioExiste(state.socios, socioId)) {
        return state;
      }
      return { ...state, membresias: [...state.membresias, action.payload] };
    }
    case 'MEMBRESIA_EDITAR': {
      const { id, socioId } = action.payload;
      const actual = state.membresias.find((m) => m.id === id);
      if (!actual || !sePuedeModificar(actual) || !socioExiste(state.socios, socioId)) {
        return state;
      }
      // Editar no cambia el estado: eso lo hacen acciones propias.
      const cambiada = { ...action.payload, estado: actual.estado };
      return { ...state, membresias: state.membresias.map((m) => (m.id === id ? cambiada : m)) };
    }
    case 'MEMBRESIA_CANCELAR':
      // Borrado logico, como DELETE en el backend: queda en el historial como CANCELADA.
      return {
        ...state,
        membresias: state.membresias.map((m) =>
          m.id === action.id && sePuedeModificar(m) ? { ...m, estado: 'CANCELADA' as const } : m,
        ),
      };
  }
}

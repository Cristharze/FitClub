import { createContext, useContext, useReducer, type Dispatch, type ReactNode } from 'react';
import { estadoInicial, fitclubReducer, type FitClubAction, type FitClubState } from './fitclubReducer';

type Valor = FitClubState & { dispatch: Dispatch<FitClubAction> };

const FitClubContext = createContext<Valor | null>(null);

/** Una sola copia de los datos para todas las pantallas. Vive en memoria. */
export function FitClubProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(fitclubReducer, estadoInicial);
  return <FitClubContext.Provider value={{ ...state, dispatch }}>{children}</FitClubContext.Provider>;
}

export function useFitClub(): Valor {
  const contexto = useContext(FitClubContext);
  if (!contexto) throw new Error('useFitClub requiere FitClubProvider en _layout.tsx');
  return contexto;
}

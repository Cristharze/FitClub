import { createContext, useContext, useReducer, type Dispatch, type ReactNode } from 'react';
import { initialParkingState, parkingReducer, type ParkingAction, type ParkingState } from './parkingReducer';
type ParkingContextValue = ParkingState & { dispatch: Dispatch<ParkingAction> };
const ParkingContext = createContext<ParkingContextValue | null>(null);
export function ParkingProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(parkingReducer, initialParkingState);
  return <ParkingContext.Provider value={{ ...state, dispatch }}>{children}</ParkingContext.Provider>;
}
export function useParking(): ParkingContextValue {
  const contexto = useContext(ParkingContext);
  if (!contexto) throw new Error('useParking requiere ParkingProvider en _layout.tsx');
  return contexto;
}

import type { ReactElement } from 'react';
import { PALETTE } from '../theme/palette';
import { Pantalla } from './Pantalla';

/** Mismo aspecto para la pila principal y la del area protegida. */
export const opcionesDePila = {
  headerStyle: { backgroundColor: PALETTE.fondo },
  headerShadowVisible: false,
  headerTintColor: PALETTE.principal,
  headerTitleStyle: { fontWeight: 'bold' as const },
  contentStyle: { backgroundColor: PALETTE.fondo },
  animation: 'slide_from_right' as const,
};

export const envolverPantalla = ({ children }: { children: ReactElement }) => (
  <Pantalla>{children}</Pantalla>
);

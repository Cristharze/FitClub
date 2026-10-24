import React from 'react';
import { View } from 'react-native';
import { FondoAnimado } from './FondoAnimado';
import { PALETTE } from '../theme/palette';

/** Envuelve cada pantalla: fondo opaco animado + contenido encima. */
export function Pantalla({ children }: { children: React.ReactNode }) {
  return (
    <View style={{ flex: 1, backgroundColor: PALETTE.fondo }}>
      <FondoAnimado />
      {children}
    </View>
  );
}

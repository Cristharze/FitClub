import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Socio } from '../models/fitclub';
import { PALETTE } from '../theme/palette';

type Props = {
  socio: Socio;
  cantidadMembresias: number;
  seleccionado: boolean;
  alSeleccionar: () => void;
};

export function SocioCard({
  socio,
  cantidadMembresias,
  seleccionado,
  alSeleccionar,
}: Props) {
  return (
    <Pressable
      onPress={alSeleccionar}
      accessibilityRole="button"
      accessibilityLabel={`Ver membresias de ${socio.nombre}`}
      accessibilityState={{ selected: seleccionado }}
      style={[styles.tarjeta, seleccionado && styles.tarjetaSeleccionada]}
    >
      <View style={styles.fila}>
        <Text style={styles.nombre}>{socio.nombre}</Text>
        <Text style={styles.insignia}>SOCIO #{socio.id}</Text>
      </View>
      <Text style={styles.detalle}>{socio.email}</Text>
      <Text style={styles.detalle}>
        {cantidadMembresias} membresia(s) registradas en la demostracion
      </Text>
      <Text style={styles.accion}>
        {seleccionado ? 'Socio seleccionado' : 'Tocar para ver membresias'}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    backgroundColor: PALETTE.superficie,
    borderWidth: 1,
    borderColor: PALETTE.borde,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  tarjetaSeleccionada: { borderColor: PALETTE.acento, borderWidth: 2 },
  fila: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  nombre: { fontSize: 17, fontWeight: '800', color: PALETTE.principal },
  insignia: {
    fontSize: 11,
    fontWeight: '800',
    color: PALETTE.acento,
    backgroundColor: PALETTE.acentoClaro,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 99,
  },
  detalle: { marginTop: 8, color: PALETTE.secundario, fontSize: 13 },
  accion: { marginTop: 12, color: PALETTE.acento, fontWeight: '700' },
});

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { Vehiculo } from '../models/parking';
import { PALETTE } from '../theme/palette';

type Props = {
  vehiculo: Vehiculo;
  nombreCliente: string;
};

export function VehiculoCard({ vehiculo, nombreCliente }: Props) {
  return (
    <View style={styles.tarjeta}>
      <Text style={styles.placa}>{vehiculo.placa}</Text>
      <Text style={styles.detalle}>
        {vehiculo.marca} {vehiculo.modelo}
      </Text>
      <Text style={styles.propietario}>Cliente: {nombreCliente}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    backgroundColor: PALETTE.superficie,
    borderColor: PALETTE.borde,
    borderWidth: 1,
    borderRadius: 14,
    padding: 16,
    marginBottom: 10,
  },
  placa: { color: PALETTE.principal, fontSize: 17, fontWeight: '800' },
  detalle: { color: PALETTE.secundario, fontSize: 14, marginTop: 6 },
  propietario: { color: PALETTE.acento, fontSize: 13, marginTop: 8 },
});

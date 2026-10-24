import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { Membresia } from '../models/fitclub';
import { PALETTE } from '../theme/palette';

type Props = {
  membresia: Membresia;
  nombreSocio: string;
};

export function MembresiaCard({ membresia, nombreSocio }: Props) {
  const activa = membresia.estado === 'ACTIVA';
  return (
    <View style={styles.tarjeta}>
      <View style={styles.fila}>
        <Text style={styles.plan}>Plan {membresia.plan}</Text>
        <Text style={[styles.estado, !activa && styles.noActiva]}>
          {membresia.estado}
        </Text>
      </View>
      <Text style={styles.detalle}>
        {membresia.fechaInicio} al {membresia.fechaFin}
      </Text>
      <Text style={styles.propietario}>Socio: {nombreSocio}</Text>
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
  fila: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  plan: { color: PALETTE.principal, fontSize: 17, fontWeight: '800' },
  estado: {
    fontSize: 11,
    fontWeight: '800',
    color: PALETTE.acento,
    backgroundColor: PALETTE.acentoClaro,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 99,
  },
  noActiva: {
    color: PALETTE.inactivo,
    backgroundColor: PALETTE.inactivoClaro,
  },
  detalle: { color: PALETTE.secundario, fontSize: 14, marginTop: 6 },
  propietario: { color: PALETTE.acento, fontSize: 13, marginTop: 8 },
});

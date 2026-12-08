import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Cliente } from '../models/parking';
import { PALETTE } from '../theme/palette';

type Props = {
  cliente: Cliente;
  cantidadVehiculos: number;
  seleccionado: boolean;
  alSeleccionar: () => void;
};

export function ClienteCard({
  cliente,
  cantidadVehiculos,
  seleccionado,
  alSeleccionar,
}: Props) {
  return (
    <Pressable
      onPress={alSeleccionar}
      accessibilityRole="button"
      accessibilityLabel={`Ver vehiculos de ${cliente.nombre}`}
      accessibilityState={{ selected: seleccionado }}
      style={[styles.tarjeta, seleccionado && styles.tarjetaSeleccionada]}
    >
      <View style={styles.fila}>
        <Text style={styles.nombre}>{cliente.nombre}</Text>
        <Text style={[styles.estado, !cliente.activo && styles.inactivo]}>
          {cliente.activo ? 'ACTIVO' : 'INACTIVO'}
        </Text>
      </View>
      <Text style={styles.detalle}>{cliente.correo}</Text>
      <Text style={styles.detalle}>
        {cantidadVehiculos} vehiculo(s) registrados en la demostracion
      </Text>
      <Text style={styles.accion}>
        {seleccionado ? 'Cliente seleccionado' : 'Tocar para ver vehiculos'}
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
  estado: {
    fontSize: 11,
    fontWeight: '800',
    color: PALETTE.acento,
    backgroundColor: PALETTE.acentoClaro,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 99,
  },
  inactivo: {
    color: PALETTE.inactivo,
    backgroundColor: PALETTE.inactivoClaro,
  },
  detalle: { marginTop: 8, color: PALETTE.secundario, fontSize: 13 },
  accion: { marginTop: 12, color: PALETTE.acento, fontWeight: '700' },
});

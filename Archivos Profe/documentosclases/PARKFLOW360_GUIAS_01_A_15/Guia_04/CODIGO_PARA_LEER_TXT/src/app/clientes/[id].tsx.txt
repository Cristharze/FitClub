import { Link, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { EmptyState } from '../../components/EmptyState';
import { ReturnButton } from '../../components/ReturnButton';
import { VehiculoNavegable } from '../../components/VehiculoNavegable';
import { CLIENTES, VEHICULOS } from '../../data/demoData';
import { PALETTE } from '../../theme/palette';
import { leerIdPositivo } from '../../utils/routeParams';

/** Ruta /clientes/1, /clientes/2, etc. */
export default function DetalleClienteScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const clienteId = leerIdPositivo(id);
  const cliente = CLIENTES.find((c) => c.id === clienteId);

  if (!cliente) {
    return (
      <View style={styles.contenido}>
        <EmptyState mensaje="No se encontró el cliente solicitado o su ID no es válido." />
        <Link href="/clientes" asChild>
          <Pressable style={styles.accion} accessibilityRole="link">
            <Text style={styles.accionTexto}>Ir a la lista de clientes</Text>
          </Pressable>
        </Link>
      </View>
    );
  }

  // La relación 1:N sigue siendo el mismo filtro de la Guía 02.
  const vehiculos = VEHICULOS.filter((v) => v.clienteId === cliente.id);

  return (
    <ScrollView contentContainerStyle={styles.contenido}>
      <ReturnButton destinoSiNoHayHistorial="/clientes" />
      <Text style={styles.etiqueta}>CLIENTE N.º {cliente.id}</Text>
      <Text style={styles.titulo}>{cliente.nombre}</Text>
      <Text style={styles.dato}>Correo: {cliente.correo}</Text>
      <Text style={styles.dato}>
        Estado: {cliente.activo ? 'ACTIVO' : 'INACTIVO'}
      </Text>
      <Text style={styles.subtitulo}>Vehículos asociados ({vehiculos.length})</Text>
      {vehiculos.length === 0 ? (
        <EmptyState mensaje="Este cliente aún no tiene vehículos en los datos de demostración." />
      ) : (
        vehiculos.map((v) => (
          <VehiculoNavegable
            key={v.id}
            vehiculo={v}
            nombreCliente={cliente.nombre}
          />
        ))
      )}
      <Text style={styles.pie}>Un cliente puede tener cero, uno o varios vehículos.</Text>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  contenido: { padding: 18, paddingBottom: 40 },
  etiqueta: { color: PALETTE.acento, fontWeight: '800', marginTop: 6 },
  titulo: { marginTop: 6, fontSize: 25, color: PALETTE.principal, fontWeight: '800' },
  dato: { marginTop: 9, color: PALETTE.secundario, lineHeight: 22 },
  subtitulo: { fontSize: 18, fontWeight: '800', marginTop: 25, marginBottom: 14, color: PALETTE.principal },
  pie: { color: PALETTE.secundario, textAlign: 'center', marginTop: 13 },
  accion: { marginTop: 16, backgroundColor: PALETTE.acentoClaro, padding: 17, borderRadius: 12 },
  accionTexto: { color: PALETTE.principal, fontWeight: '700', textAlign: 'center' },
});

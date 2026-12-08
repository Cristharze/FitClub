import { useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { EmptyState } from '../../components/EmptyState';
import { useParking } from '../../state/ParkingContext';
import { leerIdPositivo } from '../../utils/routeParams';
import { PALETTE } from '../../theme/palette';
export default function DetalleVehiculo() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { clientes, vehiculos } = useParking();
  const vehiculo = vehiculos.find(v => v.id === leerIdPositivo(id));
  if (!vehiculo) return <EmptyState mensaje="Vehículo inexistente." />;
  return <ScrollView contentContainerStyle={styles.contenido}>
    <Text style={styles.titulo}>{vehiculo.placa}</Text>
    <Text style={styles.dato}>{vehiculo.marca} {vehiculo.modelo}</Text>
    <Text style={styles.dato}>Propietario: {clientes.find(c => c.id === vehiculo.clienteId)?.nombre ?? 'Sin cliente'}</Text>
  </ScrollView>;
}
const styles = StyleSheet.create({ contenido: { padding: 20 },
  titulo: { fontSize: 25, color: PALETTE.principal, fontWeight: '800' },
  dato: { color: PALETTE.secundario, marginTop: 13 },
});

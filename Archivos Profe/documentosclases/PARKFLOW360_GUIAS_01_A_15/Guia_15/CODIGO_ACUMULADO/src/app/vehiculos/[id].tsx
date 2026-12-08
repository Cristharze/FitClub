import { Link, useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { EmptyState } from '../../components/EmptyState';
import { useParking } from '../../state/ParkingContext';
import { leerIdPositivo } from '../../utils/routeParams';
import { PALETTE } from '../../theme/palette';
export default function DetalleVehiculo() {
  const { id } = useLocalSearchParams<{ id: string }>(); const router = useRouter();
  const { clientes, vehiculos, dispatch } = useParking();
  const vehiculo = vehiculos.find(v => v.id === leerIdPositivo(id));
  if (!vehiculo) return <EmptyState mensaje="Vehículo inexistente." />;
  function confirmar() {
    Alert.alert('Eliminar vehículo', `¿Eliminar ${vehiculo.placa}?`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Eliminar', style: 'destructive', onPress: () => {
        dispatch({ type: 'VEHICULO_ELIMINAR', id: vehiculo.id }); router.replace('/vehiculos');
      } },
    ]);
  }
  return <ScrollView contentContainerStyle={styles.contenido}>
    <Text style={styles.titulo}>{vehiculo.placa}</Text>
    <Text style={styles.dato}>{vehiculo.marca} {vehiculo.modelo}</Text>
    <Text style={styles.dato}>Propietario: {clientes.find(c => c.id === vehiculo.clienteId)?.nombre ?? 'Sin cliente'}</Text>
    <Link href={{ pathname: '/vehiculos/editar/[id]', params: { id: String(vehiculo.id) } }} asChild>
      <Pressable style={styles.boton}><Text style={styles.texto}>Editar vehículo</Text></Pressable>
    </Link>
    <Pressable onPress={confirmar} style={styles.peligro}><Text style={styles.texto}>Eliminar vehículo</Text></Pressable>
    <Text style={styles.aviso}>Guía 06: cambios en memoria, se pierden al reiniciar.</Text>
  </ScrollView>;
}
const styles = StyleSheet.create({ contenido: { padding: 20 },
  titulo: { fontSize: 25, fontWeight: '800', color: PALETTE.principal },
  dato: { color: PALETTE.secundario, marginTop: 13 },
  boton: { backgroundColor: PALETTE.acento, padding: 15, borderRadius: 11, marginTop: 22 },
  peligro: { backgroundColor: '#B42318', padding: 15, borderRadius: 11, marginTop: 10 },
  texto: { textAlign: 'center', color: '#fff', fontWeight: '800' },
  aviso: { marginTop: 20, color: PALETTE.secundario },
});

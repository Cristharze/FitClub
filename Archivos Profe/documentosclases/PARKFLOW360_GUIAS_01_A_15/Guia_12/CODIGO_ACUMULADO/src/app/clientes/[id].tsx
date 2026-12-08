import { Link, useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { EmptyState } from '../../components/EmptyState';
import { VehiculoNavegable } from '../../components/VehiculoNavegable';
import { useParking } from '../../state/ParkingContext';
import { leerIdPositivo } from '../../utils/routeParams';
import { PALETTE } from '../../theme/palette';
export default function DetalleCliente() {
  const { id } = useLocalSearchParams<{ id: string }>(); const router = useRouter();
  const { clientes, vehiculos, dispatch } = useParking();
  const cliente = clientes.find(c => c.id === leerIdPositivo(id));
  if (!cliente) return <View style={styles.contenido}><EmptyState mensaje="Cliente inexistente." /></View>;
  const asociados = vehiculos.filter(v => v.clienteId === cliente.id);
  function confirmarEliminar() {
    if (asociados.length > 0) {
      Alert.alert('No se puede eliminar', 'Primero elimina o reasigna sus vehículos (regla 1:N).'); return;
    }
    Alert.alert('Confirmación', `¿Eliminar a ${cliente.nombre}?`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Eliminar', style: 'destructive', onPress: () => {
        dispatch({ type: 'CLIENTE_ELIMINAR', id: cliente.id }); router.replace('/clientes');
      } },
    ]);
  }
  return <ScrollView contentContainerStyle={styles.contenido}>
    <Text style={styles.titulo}>{cliente.nombre}</Text>
    <Text style={styles.dato}>{cliente.correo} · {cliente.activo ? 'ACTIVO' : 'INACTIVO'}</Text>
    <Link href={{ pathname: '/clientes/editar/[id]', params: { id: String(cliente.id) } }} asChild>
      <Pressable style={styles.boton}><Text style={styles.texto}>Editar cliente</Text></Pressable></Link>
    <Pressable style={styles.peligro} onPress={confirmarEliminar}><Text style={styles.texto}>Eliminar cliente</Text></Pressable>
    <Text style={styles.subtitulo}>Vehículos asociados: {asociados.length}</Text>
    {asociados.length ? asociados.map(v => <VehiculoNavegable key={v.id} vehiculo={v} nombreCliente={cliente.nombre} />)
      : <EmptyState mensaje="Este cliente no tiene vehículos." />}
  </ScrollView>;
}
const styles = StyleSheet.create({
  contenido: { padding: 18, paddingBottom: 55 }, titulo: { fontSize: 25, fontWeight: '800', color: PALETTE.principal },
  dato: { marginTop: 10, color: PALETTE.secundario, lineHeight: 22 },
  subtitulo: { fontSize: 18, fontWeight: '800', color: PALETTE.principal, marginVertical: 22 },
  boton: { backgroundColor: PALETTE.acento, borderRadius: 12, padding: 14, marginTop: 20 },
  peligro: { backgroundColor: '#B42318', borderRadius: 12, padding: 14, marginTop: 10 },
  texto: { color: '#fff', textAlign: 'center', fontWeight: '800' },
});

import { useEffect, useState } from 'react';
import { Link, useLocalSearchParams, useRouter } from 'expo-router';
import { ActivityIndicator, Alert, Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { clientesApi, type ClienteDto } from '../../../infra/http/clientesApi';
import { leerIdPositivo } from '../../../utils/routeParams';
import { PALETTE } from '../../../theme/palette';
export default function DetalleClienteRemoto() {
  const { id } = useLocalSearchParams<{ id: string }>(); const router = useRouter();
  const idNumerico = leerIdPositivo(id); const [cliente, setCliente] = useState<ClienteDto | null>(null);
  const [error, setError] = useState(''); const [cargando, setCargando] = useState(true);
  useEffect(() => {
    if (!idNumerico) { setError('ID incorrecto'); setCargando(false); return; }
    let activo = true;
    clientesApi.obtener(idNumerico).then(v => { if (activo) setCliente(v); })
      .catch(e => { if (activo) setError(e instanceof Error ? e.message : 'Error'); })
      .finally(() => { if (activo) setCargando(false); });
    return () => { activo = false; };
  }, [idNumerico]);
  function eliminar() {
    if (!cliente) return;
    Alert.alert('Eliminar de PostgreSQL', `¿Eliminar ${cliente.nombre}?`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Eliminar', style: 'destructive', onPress: () => {
        void clientesApi.eliminar(cliente.id).then(() => router.replace('/remoto/clientes'))
          .catch(e => Alert.alert('No fue posible eliminar', e instanceof Error ? e.message : 'Error'));
      } },
    ]);
  }
  return <ScrollView contentContainerStyle={styles.contenido}>
    {cargando && <ActivityIndicator />}{!!error && <Text style={styles.error}>{error}</Text>}
    {cliente && <><Text style={styles.titulo}>{cliente.nombre}</Text>
      <Text style={styles.dato}>{cliente.correo}</Text>
      <Text style={styles.dato}>Estado: {cliente.activo ? 'ACTIVO' : 'INACTIVO'}</Text>
      <Text style={styles.dato}>Versión en BD: {cliente.version}</Text>
      <Link href={{ pathname: '/remoto/clientes/editar/[id]', params: { id: String(cliente.id) } }} asChild>
        <Pressable style={styles.boton}><Text style={styles.blanco}>Editar registro REMOTO</Text></Pressable></Link>
      <Pressable style={styles.peligro} onPress={eliminar}><Text style={styles.blanco}>Eliminar en PostgreSQL</Text></Pressable>
      <Text style={styles.dato}>Si tiene vehículos, el backend debe rechazar la eliminación con 409.</Text>
    </>}
  </ScrollView>;
}
const styles = StyleSheet.create({ contenido: { padding: 20, paddingBottom: 45 },
  titulo: { fontSize: 24, fontWeight: '800', color: PALETTE.principal },
  dato: { color: PALETTE.secundario, marginTop: 12 }, error: { color: '#B42318' },
  boton: { backgroundColor: PALETTE.acento, padding: 16, borderRadius: 11, marginTop: 22 },
  peligro: { backgroundColor: '#B42318', padding: 16, borderRadius: 11, marginTop: 12 },
  blanco: { color: '#fff', fontWeight: '800', textAlign: 'center' },
});

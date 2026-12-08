import { useEffect, useState } from 'react';
import { Link, useLocalSearchParams, useRouter } from 'expo-router';
import { ActivityIndicator, Alert, Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { vehiculosApi, type VehiculoDto } from '../../../infra/http/vehiculosApi';
import { leerIdPositivo } from '../../../utils/routeParams';
import { PALETTE } from '../../../theme/palette';
export default function DetalleVehiculoRemoto() {
  const { id } = useLocalSearchParams<{ id: string }>(); const router = useRouter();
  const numero = leerIdPositivo(id); const [valor, setValor] = useState<VehiculoDto | null>(null);
  const [error, setError] = useState(''); const [cargando, setCargando] = useState(true);
  useEffect(() => {
    if (!numero) { setError('ID incorrecto'); setCargando(false); return; }
    let vivo = true;
    vehiculosApi.obtener(numero).then(v => { if (vivo) setValor(v); })
      .catch(e => { if (vivo) setError(e instanceof Error ? e.message : 'Error'); })
      .finally(() => { if (vivo) setCargando(false); });
    return () => { vivo = false; };
  }, [numero]);
  function eliminar() {
    if (!valor) return;
    Alert.alert('Eliminar de PostgreSQL', `¿Eliminar ${valor.placa}?`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Eliminar', style: 'destructive', onPress: () => {
        void vehiculosApi.eliminar(valor.id).then(() => router.replace('/remoto/vehiculos'))
          .catch(e => Alert.alert('No se pudo eliminar', e instanceof Error ? e.message : 'Error'));
      } },
    ]);
  }
  return <ScrollView contentContainerStyle={styles.contenido}>
    {cargando && <ActivityIndicator />}{!!error && <Text style={styles.error}>{error}</Text>}
    {valor && <><Text style={styles.titulo}>{valor.placa}</Text>
      <Text style={styles.dato}>Marca: {valor.marca}</Text><Text style={styles.dato}>Modelo: {valor.modelo}</Text>
      <Text style={styles.dato}>clienteId: {valor.clienteId} · versión: {valor.version}</Text>
      <Link href={{ pathname: '/remoto/vehiculos/editar/[id]', params: { id: String(valor.id) } }} asChild>
        <Pressable style={styles.boton}><Text style={styles.blanco}>Editar REMOTO</Text></Pressable></Link>
      <Pressable style={styles.peligro} onPress={eliminar}><Text style={styles.blanco}>Eliminar REMOTO</Text></Pressable>
    </>}
  </ScrollView>;
}
const styles = StyleSheet.create({ contenido: { padding: 20 },
  titulo: { fontSize: 25, fontWeight: '800', color: PALETTE.principal },
  dato: { marginTop: 12, color: PALETTE.secundario }, error: { color: '#B42318' },
  boton: { backgroundColor: PALETTE.acento, borderRadius: 12, padding: 15, marginTop: 20 },
  peligro: { backgroundColor: '#B42318', borderRadius: 12, padding: 15, marginTop: 10 },
  blanco: { color: '#fff', textAlign: 'center', fontWeight: '800' },
});

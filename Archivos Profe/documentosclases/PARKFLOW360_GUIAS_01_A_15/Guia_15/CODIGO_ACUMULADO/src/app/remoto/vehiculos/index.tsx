import { useCallback, useState } from 'react';
import { Link, useFocusEffect, useRouter } from 'expo-router';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { vehiculosApi, type VehiculoDto } from '../../../infra/http/vehiculosApi';
import { PALETTE } from '../../../theme/palette';
export default function VehiculosRemotos() {
  const router = useRouter(); const [lista, setLista] = useState<VehiculoDto[]>([]);
  const [error, setError] = useState(''); const [cargando, setCargando] = useState(true);
  const cargar = useCallback(async () => {
    setCargando(true); setError('');
    try { setLista(await vehiculosApi.listar()); }
    catch (e) { setError(e instanceof Error ? e.message : 'Error'); }
    finally { setCargando(false); }
  }, []);
  useFocusEffect(useCallback(() => { void cargar(); }, [cargar]));
  return <FlatList data={lista} keyExtractor={v => String(v.id)} contentContainerStyle={styles.contenido}
    ListHeaderComponent={<View><Text style={styles.titulo}>Vehículos de PostgreSQL</Text>
      <Link href="/remoto/vehiculos/nuevo" asChild><Pressable style={styles.boton}>
        <Text style={styles.blanco}>+ Crear vehículo REMOTO</Text></Pressable></Link>
      <Pressable onPress={() => void cargar()}><Text>↻ Recargar</Text></Pressable>
      {cargando && <ActivityIndicator />}{!!error && <Text style={styles.error}>{error}</Text>}
    </View>}
    renderItem={({ item }) => <Pressable style={styles.tarjeta}
      onPress={() => router.push({ pathname: '/remoto/vehiculos/[id]', params: { id: String(item.id) } })}>
      <Text style={styles.nombre}>{item.placa}</Text><Text>{item.marca} {item.modelo}</Text>
      <Text>Cliente # {item.clienteId} · v{item.version}</Text></Pressable>}
    ListEmptyComponent={!cargando && !error ? <Text>No existen vehículos remotos.</Text> : null}
  />;
}
const styles = StyleSheet.create({ contenido: { padding: 18, paddingBottom: 45 },
  titulo: { fontSize: 22, fontWeight: '800', color: PALETTE.principal },
  boton: { backgroundColor: PALETTE.acento, padding: 15, borderRadius: 12, marginVertical: 16 },
  blanco: { color: '#fff', textAlign: 'center', fontWeight: '800' }, error: { color: '#B42318' },
  tarjeta: { backgroundColor: '#fff', padding: 16, borderRadius: 12, marginTop: 10 },
  nombre: { fontSize: 17, fontWeight: '800', color: PALETTE.principal },
});

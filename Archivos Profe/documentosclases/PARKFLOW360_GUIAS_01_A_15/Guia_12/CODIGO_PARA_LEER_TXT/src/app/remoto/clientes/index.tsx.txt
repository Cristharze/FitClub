import { useCallback, useState } from 'react';
import { Link, useFocusEffect, useRouter } from 'expo-router';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { clientesApi, type ClienteDto } from '../../../infra/http/clientesApi';
import { PALETTE } from '../../../theme/palette';
export default function ClientesRemotos() {
  const router = useRouter(); const [lista, setLista] = useState<ClienteDto[]>([]);
  const [cargando, setCargando] = useState(true); const [error, setError] = useState('');
  const cargar = useCallback(async () => {
    setCargando(true); setError('');
    try { setLista(await clientesApi.listar()); }
    catch (e) { setError(e instanceof Error ? e.message : 'Error inesperado'); }
    finally { setCargando(false); }
  }, []);
  useFocusEffect(useCallback(() => { void cargar(); }, [cargar]));
  return <FlatList contentContainerStyle={styles.contenido} data={lista}
    keyExtractor={item => String(item.id)}
    ListHeaderComponent={<View>
      <Text style={styles.titulo}>Clientes en PostgreSQL</Text>
      <Link href="/remoto/clientes/nuevo" asChild><Pressable style={styles.boton}>
        <Text style={styles.blanco}>+ Nuevo cliente REMOTO</Text></Pressable></Link>
      <Pressable onPress={() => void cargar()} style={styles.secundario}><Text>↻ Recargar lista</Text></Pressable>
      {cargando && <ActivityIndicator />}{!!error && <Text style={styles.error}>{error}</Text>}
    </View>}
    renderItem={({ item }) => <Pressable style={styles.tarjeta}
      onPress={() => router.push({ pathname: '/remoto/clientes/[id]', params: { id: String(item.id) } })}>
      <Text style={styles.nombre}>{item.nombre}</Text>
      <Text>{item.correo} · Versión {item.version}</Text></Pressable>}
    ListEmptyComponent={!cargando && !error ? <Text>No existen clientes remotos.</Text> : null}
  />;
}
const styles = StyleSheet.create({ contenido: { padding: 18, paddingBottom: 45 },
  titulo: { fontSize: 23, fontWeight: '800', color: PALETTE.principal },
  boton: { backgroundColor: PALETTE.acento, borderRadius: 12, padding: 15, marginVertical: 15 },
  blanco: { color: '#fff', fontWeight: '800', textAlign: 'center' },
  secundario: { marginVertical: 8 }, error: { color: '#B42318', marginVertical: 10 },
  tarjeta: { backgroundColor: '#fff', borderWidth: 1, borderColor: PALETTE.borde, padding: 16, marginVertical: 6, borderRadius: 12 },
  nombre: { fontSize: 17, color: PALETTE.principal, fontWeight: '800', marginBottom: 6 },
});

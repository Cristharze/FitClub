import { useCallback, useState } from 'react';
import { Link, useFocusEffect, useRouter } from 'expo-router';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import type { ClienteDto } from '../../infra/http/clientesApi';
import { contarPendientes, descargarClientes, listarCache, sincronizarPendientes } from '../../offline/cache';
import { PALETTE } from '../../theme/palette';
export default function Offline() {
  const router = useRouter(); const [lista, setLista] = useState<ClienteDto[]>([]);
  const [pendientes, setPendientes] = useState(0); const [trabajando, setTrabajando] = useState(false);
  const [mensaje, setMensaje] = useState('El caché puede leerse sin conexión.');
  const cargar = useCallback(async () => {
    try { setLista(await listarCache()); setPendientes(await contarPendientes()); }
    catch (e) { setMensaje(e instanceof Error ? e.message : 'Error de SQLite'); }
  }, []);
  useFocusEffect(useCallback(() => { void cargar(); }, [cargar]));
  async function ejecutar(accion: 'descargar' | 'sincronizar') {
    setTrabajando(true);
    try {
      if (accion === 'descargar') {
        const n = await descargarClientes(); setMensaje(`${n} clientes descargados para consulta offline.`);
      } else {
        const r = await sincronizarPendientes();
        setMensaje(`${r.correctos} cambios aplicados. ${r.fallidos.length} pendientes fallidos: ${r.fallidos.join('; ')}`);
      }
      await cargar();
    } catch (e) { setMensaje(e instanceof Error ? e.message : 'Error inesperado'); }
    finally { setTrabajando(false); }
  }
  return <FlatList data={lista} keyExtractor={c => String(c.id)} contentContainerStyle={styles.contenido}
    ListHeaderComponent={<View>
      <Text style={styles.titulo}>SQLite: caché y cola manual</Text>
      <Text style={styles.ayuda}>Pendientes: {pendientes}. No sincronizamos automáticamente para evitar duplicaciones.</Text>
      <Pressable style={styles.boton} disabled={trabajando} onPress={() => void ejecutar('descargar')}>
        <Text style={styles.blanco}>Descargar clientes desde REST</Text></Pressable>
      <Pressable style={styles.boton} disabled={trabajando} onPress={() => void ejecutar('sincronizar')}>
        <Text style={styles.blanco}>Sincronizar cambios pendientes</Text></Pressable>
      {trabajando && <ActivityIndicator />}
      <Text style={styles.ayuda}>{mensaje}</Text>
    </View>}
    renderItem={({ item }) => <Pressable style={styles.tarjeta}
      onPress={() => router.push({ pathname: '/remoto/offline/[id]', params: { id: String(item.id) } })}>
      <Text style={styles.nombre}>{item.nombre}</Text>
      <Text>{item.correo} · v{item.version} · Toca para editar sin red</Text></Pressable>}
    ListEmptyComponent={<Text>El caché está vacío. Con conexión, pulsa «Descargar».</Text>}
  />;
}
const styles = StyleSheet.create({ contenido: { padding: 18, paddingBottom: 45 },
  titulo: { fontSize: 22, fontWeight: '800', color: PALETTE.principal },
  ayuda: { color: PALETTE.secundario, marginVertical: 13, lineHeight: 22 },
  boton: { backgroundColor: PALETTE.acento, padding: 14, borderRadius: 12, marginTop: 10 },
  blanco: { color: '#fff', textAlign: 'center', fontWeight: '800' },
  tarjeta: { padding: 14, backgroundColor: '#fff', marginTop: 10, borderRadius: 12 },
  nombre: { fontWeight: '800', color: PALETTE.principal },
});

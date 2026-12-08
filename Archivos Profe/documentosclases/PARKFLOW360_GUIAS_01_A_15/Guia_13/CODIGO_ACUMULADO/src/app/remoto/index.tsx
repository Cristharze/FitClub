import { Link, useRouter } from 'expo-router';
import { Alert, Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { useAuth } from '../../state/AuthContext';
import { PALETTE } from '../../theme/palette';
export default function AreaRemota() {
  const router = useRouter(); const { logout } = useAuth();
  async function salir() {
    try { await logout(); router.replace('/login'); }
    catch (e) { Alert.alert('Error al cerrar sesión', e instanceof Error ? e.message : 'Error'); }
  }
  return <ScrollView contentContainerStyle={styles.contenido}>
    <Text style={styles.titulo}>Área protegida — PostgreSQL</Text>
    <Text style={styles.ayuda}>Las siguientes operaciones necesitan un token Bearer válido.</Text>
    <Link href="/remoto/clientes" asChild><Pressable style={styles.boton}>
      <Text style={styles.blanco}>CRUD REST de Clientes</Text></Pressable></Link>
    <Link href="/remoto/vehiculos" asChild><Pressable style={styles.boton}>
      <Text style={styles.blanco}>CRUD REST de Vehículos</Text></Pressable></Link>
    <Link href="/remoto/offline" asChild><Pressable style={styles.boton}>
        <Text style={styles.blanco}>SQLite y sincronización offline</Text></Pressable></Link>
      <Link href="/remoto/fotos" asChild><Pressable style={styles.boton}>
        <Text style={styles.blanco}>Cámara, galería y subida de fotos</Text></Pressable></Link>
      <Pressable style={styles.peligro} onPress={() => void salir()}><Text style={styles.blanco}>Cerrar sesión</Text></Pressable>
  </ScrollView>;
}
const styles = StyleSheet.create({ contenido: { padding: 20 },
  titulo: { fontSize: 22, fontWeight: '800', color: PALETTE.principal },
  ayuda: { color: PALETTE.secundario, lineHeight: 23, marginVertical: 15 },
  boton: { backgroundColor: PALETTE.acento, borderRadius: 12, padding: 16, marginBottom: 13 },
  peligro: { backgroundColor: '#B42318', borderRadius: 12, padding: 16, marginTop: 20 },
  blanco: { color: '#fff', fontWeight: '800', textAlign: 'center' },
});

import { Link, useRouter } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { ClienteCard } from '../../components/ClienteCard';
import { useParking } from '../../state/ParkingContext';
import { PALETTE } from '../../theme/palette';
export default function ClientesScreen() {
  const router = useRouter(); const { clientes, vehiculos } = useParking();
  return <FlatList data={clientes} keyExtractor={c => String(c.id)}
    contentContainerStyle={styles.contenido}
    ListHeaderComponent={<View><Text style={styles.titulo}>Clientes LOCALES</Text>
      <Text style={styles.ayuda}>Se conservan hasta que cierres o recargues la aplicación.</Text>
      <Link href="/clientes/nuevo" asChild><Pressable style={styles.boton}>
        <Text style={styles.botonTexto}>+ Crear cliente</Text></Pressable></Link>
    </View>}
    renderItem={({ item }) => <ClienteCard cliente={item} seleccionado={false}
      cantidadVehiculos={vehiculos.filter(v => v.clienteId === item.id).length}
      alSeleccionar={() => router.push({ pathname: '/clientes/[id]', params: { id: String(item.id) } })} />}
    ListEmptyComponent={<Text>No hay clientes. Crea el primero.</Text>}
  />;
}
const styles = StyleSheet.create({
  contenido: { padding: 18, paddingBottom: 40 }, titulo: { fontSize: 23, fontWeight: '800', color: PALETTE.principal },
  ayuda: { color: PALETTE.secundario, marginTop: 9, marginBottom: 12 },
  boton: { backgroundColor: PALETTE.acento, borderRadius: 11, padding: 15, marginBottom: 18 },
  botonTexto: { color: '#fff', fontWeight: '800', textAlign: 'center' },
});

import { Link } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { VehiculoNavegable } from '../../components/VehiculoNavegable';
import { useParking } from '../../state/ParkingContext';
import { PALETTE } from '../../theme/palette';
export default function VehiculosScreen() {
  const { clientes, vehiculos } = useParking();
  return <FlatList data={vehiculos} keyExtractor={v => String(v.id)}
    contentContainerStyle={styles.contenido}
    ListHeaderComponent={<View><Text style={styles.titulo}>CRUD de vehículos LOCALES</Text>
      <Text style={styles.ayuda}>Crear, editar, eliminar y consultar el propietario.</Text>
      <Link href="/vehiculos/nuevo" asChild><Pressable style={styles.boton}>
        <Text style={styles.texto}>+ Crear vehículo</Text></Pressable></Link></View>}
    renderItem={({ item }) => <VehiculoNavegable vehiculo={item}
      nombreCliente={clientes.find(c => c.id === item.clienteId)?.nombre ?? 'Sin cliente'} />}
    ListEmptyComponent={<Text>No hay vehículos. Agrega uno.</Text>}
  />;
}
const styles = StyleSheet.create({ contenido: { padding: 18, paddingBottom: 40 },
  titulo: { fontSize: 23, fontWeight: '800', color: PALETTE.principal },
  ayuda: { color: PALETTE.secundario, marginTop: 10 },
  boton: { backgroundColor: PALETTE.acento, padding: 15, borderRadius: 12, marginVertical: 15 },
  texto: { color: '#fff', textAlign: 'center', fontWeight: '800' },
});

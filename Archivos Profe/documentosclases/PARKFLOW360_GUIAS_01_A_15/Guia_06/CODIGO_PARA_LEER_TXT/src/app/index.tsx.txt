import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { MetricCard } from '../components/MetricCard';
import { useParking } from '../state/ParkingContext';
import { PALETTE } from '../theme/palette';
export default function Inicio() {
  const { clientes, vehiculos } = useParking();
  return <ScrollView contentContainerStyle={styles.contenido}>
    <Text style={styles.titulo}>ParkFlow360 Mobile</Text>
    <Text style={styles.ayuda}>Guía 06: CRUD local de clientes y vehículos con relación 1:N.</Text>
    <MetricCard etiqueta="Clientes locales" valor={clientes.length} />
    <MetricCard etiqueta="Vehículos locales" valor={vehiculos.length} />
    <Link href="/clientes" asChild><Pressable style={styles.boton}><Text style={styles.texto}>Gestionar clientes →</Text></Pressable></Link>
    <Link href="/vehiculos" asChild><Pressable style={styles.boton}><Text style={styles.texto}>Gestionar vehículos →</Text></Pressable></Link>
    <Text style={styles.ayuda}>NO hay conexión REST en estas pantallas.</Text>
  </ScrollView>;
}
const styles = StyleSheet.create({
  contenido: { padding: 20, gap: 12 }, titulo: { fontSize: 26, fontWeight: '800', color: PALETTE.principal },
  ayuda: { color: PALETTE.secundario, lineHeight: 23 },
  boton: { padding: 16, borderRadius: 12, backgroundColor: PALETTE.acento },
  texto: { fontWeight: '800', color: '#fff', textAlign: 'center' },
});

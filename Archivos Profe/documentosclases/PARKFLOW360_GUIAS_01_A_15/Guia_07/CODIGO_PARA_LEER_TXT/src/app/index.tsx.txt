import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { MetricCard } from '../components/MetricCard';
import { useParkingStats } from '../hooks/useParkingStats';
import { PALETTE } from '../theme/palette';
export default function Inicio() {
  const resumen = useParkingStats();
  return <ScrollView contentContainerStyle={styles.contenido}>
    <Text style={styles.titulo}>ParkFlow360 Mobile</Text>
    <Text style={styles.ayuda}>Guía 07: dominio, infraestructura, presentación y hooks separados.</Text>
    <MetricCard etiqueta="Clientes locales" valor={resumen.clientes} />
    <MetricCard etiqueta="Vehículos locales" valor={resumen.vehiculos} />
    <MetricCard etiqueta="Clientes sin vehículos" valor={resumen.sinVehiculos} />
    <Link href="/clientes" asChild><Pressable style={styles.boton}><Text style={styles.texto}>Gestionar clientes →</Text></Pressable></Link>
    <Link href="/vehiculos" asChild><Pressable style={styles.boton}><Text style={styles.texto}>Gestionar vehículos →</Text></Pressable></Link>
  </ScrollView>;
}
const styles = StyleSheet.create({ contenido: { padding: 20, gap: 12 },
  titulo: { fontSize: 26, fontWeight: '800', color: PALETTE.principal },
  ayuda: { color: PALETTE.secundario, lineHeight: 23 },
  boton: { padding: 16, borderRadius: 12, backgroundColor: PALETTE.acento },
  texto: { fontWeight: '800', color: '#fff', textAlign: 'center' },
});

import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { PALETTE } from '../../theme/palette';
export default function AreaRemota() {
  return <ScrollView contentContainerStyle={styles.contenido}>
    <Text style={styles.titulo}>Datos PERSISTIDOS (API)</Text>
    <Text style={styles.ayuda}>Estas pantallas consultan Spring Boot y PostgreSQL. Son distintas del laboratorio local.</Text>
    <Link href="/remoto/clientes" asChild><Pressable style={styles.boton}>
      <Text style={styles.blanco}>CRUD REST de Clientes →</Text></Pressable></Link>
    <Link href="/remoto/vehiculos" asChild><Pressable style={styles.boton}>
        <Text style={styles.blanco}>CRUD REST de Vehículos →</Text></Pressable></Link>
      <Text style={styles.ayuda}>Los registros aquí están persistidos en PostgreSQL.</Text>
  </ScrollView>;
}
const styles = StyleSheet.create({ contenido: { padding: 20 },
  titulo: { fontSize: 22, fontWeight: '800', color: PALETTE.principal },
  ayuda: { color: PALETTE.secundario, lineHeight: 23, marginTop: 14, marginBottom: 15 },
  boton: { backgroundColor: PALETTE.acento, borderRadius: 12, padding: 16 },
  blanco: { color: '#fff', fontWeight: '800', textAlign: 'center' },
});

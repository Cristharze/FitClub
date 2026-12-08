import { Link } from 'expo-router';
import { ScrollView, Pressable, StyleSheet, Text, View } from 'react-native';
import { MetricCard } from '../components/MetricCard';
import { useFitClubStats } from '../hooks/useFitClubStats';
import { PALETTE } from '../theme/palette';

/** Ruta / : menu de la aplicacion. */
export default function InicioScreen() {
  const resumen = useFitClubStats();
  return (
    <ScrollView contentContainerStyle={styles.contenido}>
      <Text style={styles.etiqueta}>PROGRAMACION APLICADA - GUIAS 07 A 13</Text>
      <Text style={styles.titulo}>FitClub Mobile</Text>
      <Text style={styles.descripcion}>
        Practica local con datos ficticios. El area protegida usa PostgreSQL.
      </Text>
      <View style={styles.metricas}>
        <MetricCard etiqueta="Socios" valor={resumen.socios} />
        <MetricCard etiqueta="Membresias" valor={resumen.membresias} />
        <MetricCard etiqueta="Socios sin membresias" valor={resumen.sinMembresias} />
      </View>
      <Text style={styles.subtitulo}>Donde quieres entrar?</Text>
      <Link href="/socios" asChild>
        <Pressable style={styles.boton} accessibilityRole="link">
          <Text style={styles.botonTitulo}>Explorar socios {'>'}</Text>
          <Text style={styles.botonSub}>Ver socios y sus membresias asociadas</Text>
        </Pressable>
      </Link>
      <Link href="/membresias" asChild>
        <Pressable style={styles.boton} accessibilityRole="link">
          <Text style={styles.botonTitulo}>Explorar membresias {'>'}</Text>
          <Text style={styles.botonSub}>Consultar todas las membresias de prueba</Text>
        </Pressable>
      </Link>
      <Link href="/remoto" asChild>
        <Pressable style={styles.boton} accessibilityRole="link">
          <Text style={styles.botonTitulo}>Area protegida {'>'}</Text>
          <Text style={styles.botonSub}>Requiere iniciar sesion en el servidor</Text>
        </Pressable>
      </Link>
      <Link href="/diagnostico" asChild>
        <Pressable style={styles.boton} accessibilityRole="link">
          <Text style={styles.botonTitulo}>Configurar servidor / Diagnostico API {'>'}</Text>
          <Text style={styles.botonSub}>Comprobar la conexion con el backend</Text>
        </Pressable>
      </Link>
      <Link href="/ayuda" asChild>
        <Pressable style={styles.botonSuave} accessibilityRole="link">
          <Text style={styles.botonTitulo}>Acerca de esta guia</Text>
        </Pressable>
      </Link>
      <Text style={styles.aviso}>
        Los datos siguen en memoria: al recargar se pierden. El area protegida guarda en tu base de datos.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenido: { paddingHorizontal: 18, paddingTop: 24, paddingBottom: 42 },
  etiqueta: { fontSize: 12, fontWeight: '800', color: PALETTE.acento },
  titulo: { marginTop: 8, fontSize: 28, fontWeight: '800', color: PALETTE.principal },
  descripcion: { marginTop: 10, lineHeight: 23, color: PALETTE.secundario },
  metricas: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 20 },
  subtitulo: { marginTop: 25, marginBottom: 12, color: PALETTE.principal, fontSize: 18, fontWeight: '800' },
  boton: {
    backgroundColor: PALETTE.superficie, borderRadius: 14, padding: 17,
    borderWidth: 1, borderColor: PALETTE.borde, marginBottom: 11,
  },
  botonTitulo: { color: PALETTE.principal, fontSize: 16, fontWeight: '800' },
  botonSub: { color: PALETTE.secundario, marginTop: 6, lineHeight: 20 },
  botonSuave: { backgroundColor: PALETTE.acentoClaro, borderRadius: 14, padding: 17 },
  aviso: { marginTop: 23, lineHeight: 21, color: PALETTE.acento, fontSize: 13 },
});

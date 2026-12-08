import { useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { apiRequest, API_URL } from '../infra/http/apiClient';
import { PALETTE } from '../theme/palette';
type Salud = { status: string; application: string };
export default function Diagnostico() {
  const [cargando, setCargando] = useState(false);
  const [resultado, setResultado] = useState('Todavía no se hizo la prueba.');
  async function probar() {
    setCargando(true); setResultado('Consultando...');
    try { const respuesta = await apiRequest<Salud>('/health');
      setResultado(`HTTP 200 - ${respuesta.status} - ${respuesta.application}`);
    } catch (error) { setResultado(error instanceof Error ? error.message : 'Error no identificado'); }
    finally { setCargando(false); }
  }
  return <ScrollView contentContainerStyle={styles.contenido}>
    <Text style={styles.titulo}>Diagnóstico REST</Text>
    <Text style={styles.label}>URL efectiva: {API_URL}</Text>
    <Text style={styles.label}>En Android Emulator 10.0.2.2 apunta a la PC anfitriona.</Text>
    <Text style={styles.label}>Swagger en el navegador NO confirma conexión desde Android.</Text>
    <Pressable accessibilityRole="button" onPress={probar} disabled={cargando} style={styles.boton}>
      <Text style={styles.blanco}>Probar GET /health</Text></Pressable>
    {cargando && <ActivityIndicator size="large" />}
    <Text selectable style={styles.resultado}>{resultado}</Text>
  </ScrollView>;
}
const styles = StyleSheet.create({ contenido: { padding: 20 },
  titulo: { fontSize: 24, fontWeight: '800', color: PALETTE.principal },
  label: { color: PALETTE.secundario, marginTop: 16, lineHeight: 22 },
  boton: { backgroundColor: PALETTE.acento, padding: 17, borderRadius: 12, marginTop: 25 },
  blanco: { color: '#fff', textAlign: 'center', fontWeight: '800' },
  resultado: { marginTop: 22, padding: 14, backgroundColor: PALETTE.acentoClaro, lineHeight: 23 },
});

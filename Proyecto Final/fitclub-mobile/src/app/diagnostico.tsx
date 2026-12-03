import { useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { apiRequest, API_URL, ApiError } from '../infra/http/apiClient';
import { PALETTE } from '../theme/palette';

type Salud = { status: string; application: string };

/** Ruta /diagnostico : comprueba que la app llega al backend. */
export default function DiagnosticoScreen() {
  const [cargando, setCargando] = useState(false);
  const [resultado, setResultado] = useState('Todavia no se hizo la prueba.');

  async function probar() {
    setCargando(true);
    setResultado('Consultando...');
    try {
      const salud = await apiRequest<Salud>('/health');
      setResultado(`HTTP 200 - ${salud.status} - ${salud.application}`);
    } catch (error) {
      if (error instanceof ApiError) setResultado(`HTTP ${error.status}: ${error.message}`);
      else setResultado(error instanceof Error ? error.message : 'Error no identificado');
    } finally {
      setCargando(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.contenido}>
      <Text style={styles.titulo}>Diagnostico de la API</Text>
      <Text style={styles.dato}>URL efectiva: {API_URL}</Text>
      <Text style={styles.dato}>En el emulador, 10.0.2.2 apunta a tu PC.</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ disabled: cargando }}
        disabled={cargando}
        onPress={probar}
        style={styles.boton}
      >
        <Text style={styles.botonTexto}>Probar GET /health</Text>
      </Pressable>
      {cargando ? <ActivityIndicator size="large" color={PALETTE.acento} /> : null}
      <Text selectable style={styles.resultado}>{resultado}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenido: { padding: 18, paddingBottom: 40 },
  titulo: { fontSize: 24, fontWeight: '800', color: PALETTE.principal },
  dato: { marginTop: 12, color: PALETTE.secundario, lineHeight: 22 },
  boton: { marginTop: 22, marginBottom: 16, backgroundColor: PALETTE.acento, padding: 16, borderRadius: 12 },
  botonTexto: { color: PALETTE.sobreAcento, fontWeight: '800', textAlign: 'center' },
  resultado: {
    marginTop: 8, padding: 15, borderRadius: 12, lineHeight: 23,
    color: PALETTE.principal, backgroundColor: PALETTE.acentoClaro,
  },
});

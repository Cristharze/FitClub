import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { apiRequest, ApiError, mensajeDeError } from '../infra/http/apiClient';
import { URL_EMULADOR } from '../infra/http/serverConfig';
import { CampoTexto } from '../components/CampoTexto';
import { useAuth } from '../state/AuthContext';
import { PALETTE } from '../theme/palette';

type Salud = { status: string; application: string };

/** Ruta /diagnostico : comprueba que la app llega al backend. */
export default function DiagnosticoScreen() {
  const { apiUrl, token, cambiarServidor, cargando: iniciando } = useAuth();
  const [direccion, setDireccion] = useState(apiUrl);
  const [guardando, setGuardando] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [resultado, setResultado] = useState('Todavia no se hizo la prueba.');

  useEffect(() => setDireccion(apiUrl), [apiUrl]);

  async function guardar() {
    setGuardando(true);
    try {
      await cambiarServidor(direccion);
      setResultado('Direccion guardada. Pulsa Probar GET /health.');
    } catch (error) {
      setResultado(mensajeDeError(error));
    } finally {
      setGuardando(false);
    }
  }

  function confirmarGuardar() {
    if (!token) {
      void guardar();
      return;
    }
    Alert.alert('Cambiar servidor', 'Si cambia la URL, se cerrara la sesion actual.', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Guardar', onPress: () => void guardar() },
    ]);
  }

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
      <Text style={styles.dato}>URL efectiva: {apiUrl}</Text>
      <Text style={styles.dato}>En el emulador, 10.0.2.2 apunta a tu PC.</Text>
      <CampoTexto
        etiqueta="IP o URL del servidor"
        value={direccion}
        onChangeText={setDireccion}
        autoCapitalize="none"
        keyboardType="url"
        editable={!guardando && !cargando && !iniciando}
        placeholder="192.168.1.11"
      />
      <Pressable
        accessibilityRole="button"
        disabled={guardando || cargando || iniciando}
        onPress={() => setDireccion(URL_EMULADOR)}
        style={styles.boton}
      >
        <Text style={styles.botonTexto}>Usar direccion del emulador</Text>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        disabled={guardando || cargando || iniciando}
        onPress={confirmarGuardar}
        style={styles.boton}
      >
        <Text style={styles.botonTexto}>{guardando ? 'Guardando...' : 'Guardar direccion'}</Text>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ disabled: cargando || guardando || iniciando }}
        disabled={cargando || guardando || iniciando}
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

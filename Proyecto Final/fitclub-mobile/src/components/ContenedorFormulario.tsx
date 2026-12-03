import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { PALETTE } from '../theme/palette';

type Props = { children: ReactNode; textoBoton: string; alEnviar: () => void };

/** Desplazamiento, espacio para el teclado y boton de envio de cada formulario. */
export function ContenedorFormulario({ children, textoBoton, alEnviar }: Props) {
  return (
    <KeyboardAvoidingView behavior="padding" style={styles.pantalla}>
      <ScrollView contentContainerStyle={styles.contenido} keyboardShouldPersistTaps="handled">
        {children}
        <Pressable accessibilityRole="button" onPress={alEnviar} style={styles.boton}>
          <Text style={styles.botonTexto}>{textoBoton}</Text>
        </Pressable>
        <Text style={styles.ayuda}>Validar en el movil no reemplaza validar en Spring Boot.</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1 },
  contenido: { padding: 18, paddingBottom: 55 },
  boton: { marginTop: 24, padding: 17, backgroundColor: PALETTE.acento, borderRadius: 12 },
  botonTexto: { textAlign: 'center', color: PALETTE.sobreAcento, fontWeight: '800' },
  ayuda: { marginTop: 15, color: PALETTE.secundario, lineHeight: 21 },
});

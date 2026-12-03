import { StyleSheet, Text } from 'react-native';
import { PALETTE } from '../theme/palette';

/** Mensaje de validacion; el lector de pantalla lo anuncia. */
export function MensajeError({ mensaje }: { mensaje?: string }) {
  if (!mensaje) return null;
  return (
    <Text accessibilityRole="alert" accessibilityLiveRegion="polite" style={styles.error}>
      {mensaje}
    </Text>
  );
}

const styles = StyleSheet.create({
  error: { color: PALETTE.error, marginTop: 6, fontSize: 13, lineHeight: 19 },
});

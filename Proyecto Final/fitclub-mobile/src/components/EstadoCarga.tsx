import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { PALETTE } from '../theme/palette';
import { MensajeError } from './MensajeError';

type Props = { cargando: boolean; error: string; alReintentar: () => void };

/** Indicador de espera y mensaje de error con boton de reintento. */
export function EstadoCarga({ cargando, error, alReintentar }: Props) {
  return (
    <View>
      {cargando ? <ActivityIndicator size="large" color={PALETTE.acento} /> : null}
      <MensajeError mensaje={error} />
      {error ? (
        <Pressable accessibilityRole="button" onPress={alReintentar} style={styles.boton}>
          <Text style={styles.texto}>Reintentar</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  boton: { marginVertical: 10, padding: 14, borderRadius: 12, backgroundColor: PALETTE.acentoClaro },
  texto: { textAlign: 'center', fontWeight: '800', color: PALETTE.principal },
});

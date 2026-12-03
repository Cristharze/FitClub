import { StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';
import { PALETTE } from '../theme/palette';
import { MensajeError } from './MensajeError';

type Props = TextInputProps & { etiqueta: string; error?: string };

/** Etiqueta + entrada controlada + mensaje de error. */
export function CampoTexto({ etiqueta, error, ...propsEntrada }: Props) {
  return (
    <View>
      <Text style={styles.etiqueta}>{etiqueta}</Text>
      <TextInput
        accessibilityLabel={etiqueta}
        placeholderTextColor={PALETTE.secundario}
        autoCorrect={false}
        {...propsEntrada}
        style={[styles.entrada, error ? styles.entradaConError : null]}
      />
      <MensajeError mensaje={error} />
    </View>
  );
}

const styles = StyleSheet.create({
  etiqueta: { fontWeight: '800', color: PALETTE.principal, marginTop: 16, marginBottom: 8 },
  entrada: {
    minHeight: 48,
    backgroundColor: PALETTE.superficie,
    borderWidth: 1,
    borderColor: PALETTE.borde,
    borderRadius: 12,
    paddingHorizontal: 14,
    color: PALETTE.principal,
  },
  entradaConError: { borderColor: PALETTE.error },
});

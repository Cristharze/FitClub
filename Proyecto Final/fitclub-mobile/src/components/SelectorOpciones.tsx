import { Pressable, StyleSheet, Text, View } from 'react-native';
import { PALETTE } from '../theme/palette';
import { MensajeError } from './MensajeError';

type Opcion = { id: number; texto: string };
type Props = {
  etiqueta: string;
  opciones: readonly Opcion[];
  elegido: number | null;
  alElegir: (id: number) => void;
  error?: string;
};

/** Lista de opciones donde solo se puede marcar una. */
export function SelectorOpciones({ etiqueta, opciones, elegido, alElegir, error }: Props) {
  return (
    <View accessibilityRole="radiogroup">
      <Text style={styles.etiqueta}>{etiqueta}</Text>
      {opciones.map((opcion) => {
        const marcada = opcion.id === elegido;
        return (
          <Pressable
            key={opcion.id}
            accessibilityRole="radio"
            accessibilityState={{ checked: marcada }}
            onPress={() => alElegir(opcion.id)}
            style={[styles.opcion, marcada && styles.opcionMarcada]}
          >
            <Text style={styles.texto}>
              {marcada ? '◉ ' : '○ '}
              {opcion.texto}
            </Text>
          </Pressable>
        );
      })}
      <MensajeError mensaje={error} />
    </View>
  );
}

const styles = StyleSheet.create({
  etiqueta: { fontWeight: '800', color: PALETTE.principal, marginTop: 16, marginBottom: 8 },
  opcion: {
    minHeight: 48,
    justifyContent: 'center',
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: PALETTE.borde,
    marginBottom: 8,
  },
  opcionMarcada: { backgroundColor: PALETTE.acentoClaro, borderColor: PALETTE.acento },
  texto: { color: PALETTE.principal },
});

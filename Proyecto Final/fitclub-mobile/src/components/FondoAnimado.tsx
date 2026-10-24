import React, { useEffect } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { PALETTE } from '../theme/palette';

// Reloj global: todas las pantallas calculan la fase desde el mismo instante,
// asi el fondo NO se reinicia al navegar y la transicion se ve continua.
const INICIO = Date.now();

type OrbeProps = {
  color: string;
  tamano: number;
  x: number;
  y: number;
  deriva: number;
  duracion: number;
};

// Muchas capas muy tenues = degradado suave sin bandas visibles.
const CAPAS = [1, 0.88, 0.76, 0.64, 0.52, 0.4, 0.28];

function Orbe({ color, tamano, x, y, deriva, duracion }: OrbeProps) {
  const fase = useSharedValue(((Date.now() - INICIO) % duracion) / duracion);

  useEffect(() => {
    const inicial = ((Date.now() - INICIO) % duracion) / duracion;
    fase.value = inicial;
    fase.value = withSequence(
      withTiming(1, { duration: duracion * (1 - inicial), easing: Easing.linear }),
      withRepeat(
        withSequence(
          withTiming(0, { duration: 0 }),
          withTiming(1, { duration: duracion, easing: Easing.linear }),
        ),
        -1,
        false,
      ),
    );
  }, [duracion, fase]);

  const movimiento = useAnimatedStyle(() => {
    const angulo = fase.value * 2 * Math.PI;
    return {
      transform: [
        { translateX: Math.sin(angulo) * deriva },
        { translateY: Math.cos(angulo) * deriva * 0.7 },
      ],
    };
  });

  return (
    <Animated.View
      pointerEvents="none"
      renderToHardwareTextureAndroid
      style={[
        { position: 'absolute', left: x, top: y, width: tamano, height: tamano },
        movimiento,
      ]}
    >
      {CAPAS.map((factor) => {
        const lado = tamano * factor;
        return (
          <View
            key={factor}
            style={{
              position: 'absolute',
              width: lado,
              height: lado,
              borderRadius: lado / 2,
              left: (tamano - lado) / 2,
              top: (tamano - lado) / 2,
              backgroundColor: color,
              opacity: 0.035,
            }}
          />
        );
      })}
    </Animated.View>
  );
}

/** Fondo vivo: dos luces que derivan lentamente. Es opaco (no deja ver la pantalla anterior). */
export function FondoAnimado() {
  const { width, height } = useWindowDimensions();
  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.fondo]}>
      <Orbe color={PALETTE.acento} tamano={width * 1.2} x={-width * 0.4} y={-height * 0.05} deriva={46} duracion={16000} />
      <Orbe color={PALETTE.violeta} tamano={width * 1.1} x={width * 0.2} y={height * 0.45} deriva={54} duracion={20000} />
    </View>
  );
}

const styles = StyleSheet.create({
  fondo: { backgroundColor: PALETTE.fondo, overflow: 'hidden' },
});

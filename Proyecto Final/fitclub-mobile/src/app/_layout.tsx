import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Pantalla } from '../components/Pantalla';
import { PALETTE } from '../theme/palette';

/** Pila de pantallas opacas, con fondo animado continuo y transicion nativa. */
export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenLayout={({ children }) => <Pantalla>{children}</Pantalla>}
        screenOptions={{
          headerStyle: { backgroundColor: PALETTE.fondo },
          headerShadowVisible: false,
          headerTintColor: PALETTE.principal,
          headerTitleStyle: { fontWeight: 'bold' },
          contentStyle: { backgroundColor: PALETTE.fondo },
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name="index" options={{ title: 'FitClub' }} />
        <Stack.Screen name="socios/index" options={{ title: 'Socios' }} />
        <Stack.Screen name="socios/[id]" options={{ title: 'Detalle del socio' }} />
        <Stack.Screen name="membresias/index" options={{ title: 'Membresias' }} />
        <Stack.Screen name="membresias/[id]" options={{ title: 'Detalle de la membresia' }} />
        <Stack.Screen name="ayuda" options={{ title: 'Acerca de la practica' }} />
        <Stack.Screen name="+not-found" options={{ title: 'Ruta desconocida' }} />
      </Stack>
    </>
  );
}

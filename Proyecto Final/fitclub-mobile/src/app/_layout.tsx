import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { envolverPantalla, opcionesDePila } from '../components/opcionesDePila';
import { AuthProvider } from '../state/AuthContext';
import { FitClubProvider } from '../state/FitClubContext';

/** Pila de pantallas opacas, con fondo animado continuo y transicion nativa. */
export default function RootLayout() {
  return (
    <AuthProvider>
      <FitClubProvider>
        <StatusBar style="light" />
        <Stack
          screenLayout={envolverPantalla}
          screenOptions={opcionesDePila}
        >
          <Stack.Screen name="index" options={{ title: 'FitClub' }} />
          <Stack.Screen name="socios/index" options={{ title: 'Socios' }} />
          <Stack.Screen name="socios/nuevo" options={{ title: 'Nuevo socio' }} />
          <Stack.Screen name="socios/editar/[id]" options={{ title: 'Editar socio' }} />
          <Stack.Screen name="socios/[id]" options={{ title: 'Detalle del socio' }} />
          <Stack.Screen name="membresias/index" options={{ title: 'Membresias' }} />
          <Stack.Screen name="membresias/nuevo" options={{ title: 'Nueva membresia' }} />
          <Stack.Screen name="membresias/editar/[id]" options={{ title: 'Editar membresia' }} />
          <Stack.Screen name="membresias/[id]" options={{ title: 'Detalle de la membresia' }} />
          <Stack.Screen name="diagnostico" options={{ title: 'Diagnostico API' }} />
          <Stack.Screen name="login" options={{ title: 'Iniciar sesion' }} />
          <Stack.Screen name="remoto" options={{ headerShown: false }} />
          <Stack.Screen name="ayuda" options={{ title: 'Acerca de la practica' }} />
          <Stack.Screen name="+not-found" options={{ title: 'Ruta desconocida' }} />
        </Stack>
      </FitClubProvider>
    </AuthProvider>
  );
}

import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ParkingProvider } from '../state/ParkingContext';
import { AuthProvider } from '../state/AuthContext';
import { PALETTE } from '../theme/palette';
export default function RootLayout() {
  return <AuthProvider><ParkingProvider><>
    <StatusBar style="light" />
    <Stack screenOptions={{ headerStyle: { backgroundColor: PALETTE.principal },
      headerTintColor: PALETTE.superficie, contentStyle: { backgroundColor: PALETTE.fondo } }}>
      <Stack.Screen name="index" options={{ title: 'ParkFlow360' }} />
      <Stack.Screen name="clientes/index" options={{ title: 'Clientes' }} />
      <Stack.Screen name="clientes/nuevo" options={{ title: 'Nuevo cliente' }} />
      <Stack.Screen name="clientes/editar/[id]" options={{ title: 'Editar cliente' }} />
      <Stack.Screen name="clientes/[id]" options={{ title: 'Detalle cliente' }} />
      <Stack.Screen name="vehiculos/index" options={{ title: 'Vehículos' }} />
      <Stack.Screen name="vehiculos/nuevo" options={{ title: 'Nuevo vehículo' }} />
      <Stack.Screen name="vehiculos/editar/[id]" options={{ title: 'Editar vehículo' }} />
      <Stack.Screen name="vehiculos/[id]" options={{ title: 'Detalle vehículo' }} />
      <Stack.Screen name="diagnostico" options={{ title: 'Diagnóstico API' }} />
        <Stack.Screen name="login" options={{ title: 'Iniciar sesión' }} />
        <Stack.Screen name="remoto" options={{ headerShown: false }} />
        <Stack.Screen name="ayuda" options={{ title: 'Ayuda' }} />
    </Stack>
  </></ParkingProvider></AuthProvider>;
}

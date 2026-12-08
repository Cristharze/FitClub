import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { PALETTE } from '../theme/palette';
export default function RootLayout() {
  return <>
    <StatusBar style="light" />
    <Stack screenOptions={{ headerStyle: { backgroundColor: PALETTE.principal },
      headerTintColor: PALETTE.superficie, headerTitleStyle: { fontWeight: 'bold' },
      contentStyle: { backgroundColor: PALETTE.fondo } }}>
      <Stack.Screen name="index" options={{ title: 'ParkFlow360' }} />
      <Stack.Screen name="clientes/index" options={{ title: 'Clientes' }} />
      <Stack.Screen name="clientes/[id]" options={{ title: 'Cliente' }} />
      <Stack.Screen name="vehiculos/index" options={{ title: 'Vehículos' }} />
      <Stack.Screen name="vehiculos/[id]" options={{ title: 'Vehículo' }} />
      <Stack.Screen name="vehiculos/nuevo" options={{ title: 'Nuevo vehículo' }} />
      <Stack.Screen name="ayuda" options={{ title: 'Ayuda' }} />
      <Stack.Screen name="+not-found" options={{ title: 'Ruta desconocida' }} />
    </Stack>
  </>;
}

import { Redirect, Stack } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';
import { envolverPantalla, opcionesDePila } from '../../components/opcionesDePila';
import { useAuth } from '../../state/AuthContext';
import { PALETTE } from '../../theme/palette';

/** Protege todo /remoto. El backend tambien protege cada endpoint: esto solo es la interfaz. */
export default function RemotoLayout() {
  const { cargando, token } = useAuth();
  if (cargando) {
    return (
      <View style={{ flex: 1, justifyContent: 'center' }}>
        <ActivityIndicator size="large" color={PALETTE.acento} />
      </View>
    );
  }
  if (!token) return <Redirect href="/login" />;
  return (
    <Stack screenLayout={envolverPantalla} screenOptions={opcionesDePila}>
      <Stack.Screen name="index" options={{ title: 'Area protegida' }} />
      <Stack.Screen name="socios/index" options={{ title: 'Socios (servidor)' }} />
      <Stack.Screen name="socios/nuevo" options={{ title: 'Nuevo socio' }} />
      <Stack.Screen name="socios/[id]" options={{ title: 'Detalle del socio' }} />
      <Stack.Screen name="socios/editar/[id]" options={{ title: 'Editar socio' }} />
      <Stack.Screen name="membresias/index" options={{ title: 'Membresias (servidor)' }} />
      <Stack.Screen name="membresias/nuevo" options={{ title: 'Nueva membresia' }} />
      <Stack.Screen name="membresias/[id]" options={{ title: 'Detalle de la membresia' }} />
      <Stack.Screen name="membresias/editar/[id]" options={{ title: 'Editar membresia' }} />
      <Stack.Screen name="offline/index" options={{ title: 'Sin conexion' }} />
      <Stack.Screen name="offline/[id]" options={{ title: 'Editar sin conexion' }} />
      <Stack.Screen name="fotos" options={{ title: 'Fotos' }} />
    </Stack>
  );
}

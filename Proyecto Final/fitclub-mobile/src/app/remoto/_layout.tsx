import { Redirect, Stack, useSegments } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';
import { envolverPantalla, opcionesDePila } from '../../components/opcionesDePila';
import { useAuth } from '../../state/AuthContext';
import { puedeAbrirSeccion } from '../../domain/permisos';
import { PALETTE } from '../../theme/palette';

/** Protege todo /remoto. El backend tambien protege cada endpoint: esto solo es la interfaz. */
export default function RemotoLayout() {
  const { cargando, token, usuario } = useAuth();
  const segmentos: readonly string[] = useSegments();
  const seccion = segmentos[1] ?? '';
  if (cargando) {
    return (
      <View style={{ flex: 1, justifyContent: 'center' }}>
        <ActivityIndicator size="large" color={PALETTE.acento} />
      </View>
    );
  }
  if (!token || !usuario) return <Redirect href="/login" />;
  if (segmentos[0] === 'remoto' && !puedeAbrirSeccion(usuario.rol, seccion)) {
    return <Redirect href="/remoto" />;
  }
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
      <Stack.Screen name="usuarios/index" options={{ title: 'Usuarios' }} />
      <Stack.Screen name="usuarios/nuevo" options={{ title: 'Nuevo usuario' }} />
      <Stack.Screen name="usuarios/[id]" options={{ title: 'Detalle del usuario' }} />
      <Stack.Screen name="usuarios/editar/[id]" options={{ title: 'Editar usuario' }} />
      <Stack.Screen name="offline/index" options={{ title: 'Sin conexion' }} />
      <Stack.Screen name="offline/[id]" options={{ title: 'Editar sin conexion' }} />
      <Stack.Screen name="mis-membresias" options={{ title: 'Mis membresias' }} />
      <Stack.Screen name="mis-reservas" options={{ title: 'Mis reservas' }} />
      <Stack.Screen name="mis-horarios" options={{ title: 'Mis horarios' }} />
      <Stack.Screen name="fotos" options={{ title: 'Fotos' }} />
    </Stack>
  );
}

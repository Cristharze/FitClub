import { ActivityIndicator, View } from 'react-native';
import { Redirect, Stack } from 'expo-router';
import { useAuth } from '../../state/AuthContext';
/** Protege las pantallas; el backend debe proteger TAMBIÉN cada endpoint. */
export default function RemoteLayout() {
  const { cargando, token } = useAuth();
  if (cargando) return <View style={{ flex: 1, justifyContent: 'center' }}><ActivityIndicator /></View>;
  if (!token) return <Redirect href="/login" />;
  return <Stack />;
}

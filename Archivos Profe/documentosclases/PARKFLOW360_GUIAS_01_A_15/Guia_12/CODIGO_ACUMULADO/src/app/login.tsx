import { useState } from 'react';
import { useRouter } from 'expo-router';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextInput } from 'react-native';
import { useAuth } from '../state/AuthContext';
import { PALETTE } from '../theme/palette';
export default function LoginScreen() {
  const router = useRouter(); const { login } = useAuth();
  const [usuario, setUsuario] = useState(''); const [password, setPassword] = useState('');
  const [error, setError] = useState(''); const [cargando, setCargando] = useState(false);
  async function entrar() {
    if (!usuario.trim() || !password) { setError('Usuario y contraseña son obligatorios.'); return; }
    setCargando(true); setError('');
    try { await login(usuario, password); router.replace('/remoto'); }
    catch (e) { setError(e instanceof Error ? e.message : 'Error inesperado'); }
    finally { setCargando(false); }
  }
  return <ScrollView contentContainerStyle={styles.contenido} keyboardShouldPersistTaps="handled">
    <Text style={styles.titulo}>Iniciar sesión</Text>
    <Text style={styles.label}>USUARIO</Text>
    <TextInput accessibilityLabel="Usuario" autoCapitalize="none" value={usuario}
      onChangeText={setUsuario} style={styles.input} placeholder="usuario" />
    <Text style={styles.label}>CONTRASEÑA</Text>
    <TextInput accessibilityLabel="Contraseña" value={password} onChangeText={setPassword}
      secureTextEntry style={styles.input} placeholder="Contraseña" />
    {!!error && <Text accessibilityRole="alert" style={styles.error}>{error}</Text>}
    <Pressable onPress={() => void entrar()} disabled={cargando} style={styles.boton}>
      <Text style={styles.blanco}>Iniciar sesión</Text></Pressable>
    {cargando && <ActivityIndicator />}
    <Text style={styles.ayuda}>En producción debes usar HTTPS y cuentas reales del backend.</Text>
  </ScrollView>;
}
const styles = StyleSheet.create({ contenido: { padding: 20, paddingBottom: 45 },
  titulo: { fontSize: 25, fontWeight: '800', color: PALETTE.principal },
  label: { fontWeight: '800', color: PALETTE.principal, marginTop: 23, marginBottom: 10 },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: PALETTE.borde, borderRadius: 10, padding: 13 },
  error: { color: '#B42318', marginTop: 15 },
  boton: { backgroundColor: PALETTE.acento, marginTop: 22, padding: 15, borderRadius: 12 },
  blanco: { color: '#fff', textAlign: 'center', fontWeight: '800' },
  ayuda: { color: PALETTE.secundario, marginTop: 22, lineHeight: 21 },
});

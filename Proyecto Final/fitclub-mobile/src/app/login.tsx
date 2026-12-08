import { Link, Redirect } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { CampoTexto } from '../components/CampoTexto';
import { ContenedorFormulario } from '../components/ContenedorFormulario';
import { MensajeError } from '../components/MensajeError';
import { mensajeDeError } from '../infra/http/apiClient';
import { useAuth } from '../state/AuthContext';
import { PALETTE } from '../theme/palette';

/** Ruta /login */
export default function LoginScreen() {
  const { token, cargando, aviso, login, apiUrl } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);

  if (cargando) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size="large" color={PALETTE.acento} />
      </View>
    );
  }
  // Con sesion no hay nada que hacer aqui.
  if (token) return <Redirect href="/remoto" />;

  async function entrar() {
    if (enviando) return;
    if (!email.trim() || !password) {
      setError('Correo y contrasena son obligatorios.');
      return;
    }
    setEnviando(true);
    setError('');
    try {
      await login(email, password);
    } catch (e) {
      setError(mensajeDeError(e));
      setEnviando(false);
    }
  }

  return (
    <ContenedorFormulario
      textoBoton={enviando ? 'Entrando...' : 'Iniciar sesion'}
      alEnviar={() => void entrar()}
    >
      {aviso ? <Text style={styles.aviso}>{aviso}</Text> : null}
      <CampoTexto
        etiqueta="Correo"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />
      <CampoTexto
        etiqueta="Contrasena"
        value={password}
        onChangeText={setPassword}
        autoCapitalize="none"
        secureTextEntry
      />
      <MensajeError mensaje={error} />
      <Text style={styles.aviso}>Servidor: {apiUrl}</Text>
      <Link href="/diagnostico" asChild>
        <Pressable accessibilityRole="link" disabled={enviando}>
          <Text style={styles.aviso}>Configurar servidor / Diagnostico API</Text>
        </Pressable>
      </Link>
    </ContenedorFormulario>
  );
}

const styles = StyleSheet.create({
  centro: { flex: 1, justifyContent: 'center' },
  aviso: { color: PALETTE.inactivo, lineHeight: 22 },
});

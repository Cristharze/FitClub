import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { PALETTE } from '../theme/palette';
import { validarCliente, type ClienteFormValue, type ClienteFormErrores } from '../domain/validaciones';
type Props = { valorInicial?: ClienteFormValue; alGuardar: (v: ClienteFormValue) => void; textoBoton: string };
export function ClienteForm({ valorInicial, alGuardar, textoBoton }: Props) {
  const [valor, setValor] = useState<ClienteFormValue>(valorInicial ?? { nombre: '', correo: '', activo: true });
  const [errores, setErrores] = useState<ClienteFormErrores>({});
  function guardar() {
    const encontrados = validarCliente(valor); setErrores(encontrados);
    if (Object.keys(encontrados).length > 0) return;
    alGuardar({ ...valor, nombre: valor.nombre.trim(), correo: valor.correo.trim().toLowerCase() });
  }
  return <ScrollView contentContainerStyle={styles.contenido} keyboardShouldPersistTaps="handled">
    <Text style={styles.label}>NOMBRE COMPLETO</Text>
    <TextInput accessibilityLabel="Nombre completo" value={valor.nombre}
      onChangeText={nombre => setValor(v => ({ ...v, nombre }))}
      placeholder="Ej.: Rosa López" style={styles.input} />
    {errores.nombre && <Text style={styles.error}>{errores.nombre}</Text>}
    <Text style={styles.label}>CORREO</Text>
    <TextInput accessibilityLabel="Correo" value={valor.correo}
      onChangeText={correo => setValor(v => ({ ...v, correo }))} autoCapitalize="none"
      keyboardType="email-address" placeholder="rosa@ejemplo.com" style={styles.input} />
    {errores.correo && <Text style={styles.error}>{errores.correo}</Text>}
    <View style={styles.fila}><Text style={styles.label}>CLIENTE ACTIVO</Text>
      <Switch accessibilityLabel="Cliente activo" value={valor.activo}
        onValueChange={activo => setValor(v => ({ ...v, activo }))} /></View>
    <Pressable accessibilityRole="button" style={styles.boton} onPress={guardar}>
      <Text style={styles.botonTexto}>{textoBoton}</Text></Pressable>
  </ScrollView>;
}
const styles = StyleSheet.create({
  contenido: { padding: 18, paddingBottom: 50 },
  label: { marginTop: 18, marginBottom: 9, color: PALETTE.principal, fontWeight: '800' },
  input: { borderWidth: 1, borderColor: PALETTE.borde, backgroundColor: '#fff', borderRadius: 10, padding: 14 },
  error: { marginTop: 6, color: '#B42318' },
  fila: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  boton: { backgroundColor: PALETTE.acento, padding: 17, marginTop: 24, borderRadius: 12 },
  botonTexto: { color: '#fff', textAlign: 'center', fontWeight: '800' },
});

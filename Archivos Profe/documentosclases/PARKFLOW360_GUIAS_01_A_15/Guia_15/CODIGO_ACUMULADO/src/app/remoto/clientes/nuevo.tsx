import { useState } from 'react';
import { useRouter } from 'expo-router';
import { ActivityIndicator, Alert, Text, View } from 'react-native';
import { ClienteForm } from '../../../components/ClienteForm';
import { clientesApi } from '../../../infra/http/clientesApi';
import type { ClienteFormValue } from '../../../domain/validaciones';
export default function NuevoClienteRemoto() {
  const router = useRouter(); const [guardando, setGuardando] = useState(false);
  async function guardar(valor: ClienteFormValue) {
    if (guardando) return; setGuardando(true);
    try { await clientesApi.crear(valor); router.replace('/remoto/clientes'); }
    catch (e) { Alert.alert('No se guardó', e instanceof Error ? e.message : 'Error inesperado'); }
    finally { setGuardando(false); }
  }
  return <View style={{ flex: 1 }}><ClienteForm alGuardar={v => void guardar(v)} textoBoton="Guardar en PostgreSQL" />
    {guardando && <ActivityIndicator />}{guardando && <Text style={{ textAlign: 'center' }}>Enviando al servidor...</Text>}</View>;
}

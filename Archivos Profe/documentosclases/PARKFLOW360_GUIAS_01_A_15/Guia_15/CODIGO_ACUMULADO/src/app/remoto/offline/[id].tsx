import { useEffect, useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ActivityIndicator, Alert, Text } from 'react-native';
import { ClienteForm } from '../../../components/ClienteForm';
import type { ClienteDto } from '../../../infra/http/clientesApi';
import { dejarPendiente, listarCache } from '../../../offline/cache';
import { leerIdPositivo } from '../../../utils/routeParams';
import type { ClienteFormValue } from '../../../domain/validaciones';
export default function EditorOffline() {
  const { id } = useLocalSearchParams<{ id: string }>(); const router = useRouter();
  const numero = leerIdPositivo(id); const [cliente, setCliente] = useState<ClienteDto | null>(null);
  useEffect(() => {
    let activo = true;
    void listarCache().then(c => { if (activo) setCliente(c.find(x => x.id === numero) ?? null); });
    return () => { activo = false; };
  }, [numero]);
  async function guardar(valor: ClienteFormValue) {
    if (!cliente) return;
    try { await dejarPendiente({ ...cliente, ...valor });
      Alert.alert('Guardado en cola local', 'Se enviará manualmente cuando tengas conexión.');
      router.replace('/remoto/offline'); }
    catch (e) { Alert.alert('SQLite', e instanceof Error ? e.message : 'Error'); }
  }
  if (!cliente) return <><ActivityIndicator /><Text style={{ padding: 15 }}>Buscando cliente en caché...</Text></>;
  return <ClienteForm valorInicial={cliente} textoBoton="Guardar cambio PENDIENTE"
    alGuardar={v => void guardar(v)} />;
}

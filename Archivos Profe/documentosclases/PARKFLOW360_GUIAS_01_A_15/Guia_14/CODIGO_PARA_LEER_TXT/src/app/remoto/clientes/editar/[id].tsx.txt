import { useEffect, useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ActivityIndicator, Alert, Text, View } from 'react-native';
import { ClienteForm } from '../../../../components/ClienteForm';
import { clientesApi, type ClienteDto } from '../../../../infra/http/clientesApi';
import { leerIdPositivo } from '../../../../utils/routeParams';
import type { ClienteFormValue } from '../../../../domain/validaciones';
export default function EditarClienteRemoto() {
  const { id } = useLocalSearchParams<{ id: string }>(); const router = useRouter();
  const numero = leerIdPositivo(id); const [cliente, setCliente] = useState<ClienteDto | null>(null);
  const [error, setError] = useState(''); const [guardando, setGuardando] = useState(false);
  useEffect(() => {
    if (!numero) { setError('ID incorrecto'); return; }
    let activo = true;
    clientesApi.obtener(numero).then(v => { if (activo) setCliente(v); })
      .catch(e => { if (activo) setError(e instanceof Error ? e.message : 'Error'); });
    return () => { activo = false; };
  }, [numero]);
  async function guardar(valor: ClienteFormValue) {
    if (!cliente || guardando) return;
    setGuardando(true);
    try { await clientesApi.editar(cliente.id, valor, cliente.version); router.replace('/remoto/clientes'); }
    catch (e) { Alert.alert('No se guardó', e instanceof Error ? e.message : 'Error'); }
    finally { setGuardando(false); }
  }
  return <View style={{ flex: 1 }}>
    {!!error && <Text style={{ padding: 15, color: '#B42318' }}>{error}</Text>}
    {!cliente && !error && <ActivityIndicator />}
    {cliente && <ClienteForm key={cliente.id} valorInicial={cliente} textoBoton="Actualizar en PostgreSQL"
      alGuardar={v => void guardar(v)} />}
    {guardando && <ActivityIndicator />}
  </View>;
}

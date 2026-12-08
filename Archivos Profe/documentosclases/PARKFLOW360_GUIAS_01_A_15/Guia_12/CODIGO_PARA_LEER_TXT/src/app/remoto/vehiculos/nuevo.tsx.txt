import { useEffect, useState } from 'react';
import { useRouter } from 'expo-router';
import { ActivityIndicator, Alert, Text } from 'react-native';
import { VehicleForm } from '../../../components/VehicleForm';
import { clientesApi, type ClienteDto } from '../../../infra/http/clientesApi';
import { vehiculosApi } from '../../../infra/http/vehiculosApi';
import type { VehiculoFormValue } from '../../../domain/validaciones';
export default function NuevoVehiculoRemoto() {
  const router = useRouter(); const [clientes, setClientes] = useState<ClienteDto[]>([]);
  const [error, setError] = useState(''); const [guardando, setGuardando] = useState(false);
  useEffect(() => {
    let vivo = true;
    clientesApi.listar().then(v => { if (vivo) setClientes(v); })
      .catch(e => { if (vivo) setError(e instanceof Error ? e.message : 'Error'); });
    return () => { vivo = false; };
  }, []);
  async function guardar(valor: VehiculoFormValue) {
    if (valor.clienteId === null || guardando) return;
    setGuardando(true);
    try { await vehiculosApi.crear({ ...valor, clienteId: valor.clienteId }); router.replace('/remoto/vehiculos'); }
    catch (e) { Alert.alert('No se guardó', e instanceof Error ? e.message : 'Error'); }
    finally { setGuardando(false); }
  }
  if (error) return <Text style={{ padding: 20, color: '#B42318' }}>{error}</Text>;
  if (!clientes.length) return <Text style={{ padding: 20 }}>Primero crea un cliente REMOTO. {guardando ? 'Guardando...' : ''}</Text>;
  return <><VehicleForm clientes={clientes} textoBoton="Guardar vehículo en PostgreSQL"
    alGuardar={v => void guardar(v)} />{guardando && <ActivityIndicator />}</>;
}

import { useEffect, useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ActivityIndicator, Alert, Text } from 'react-native';
import { VehicleForm } from '../../../../components/VehicleForm';
import { clientesApi, type ClienteDto } from '../../../../infra/http/clientesApi';
import { vehiculosApi, type VehiculoDto } from '../../../../infra/http/vehiculosApi';
import type { VehiculoFormValue } from '../../../../domain/validaciones';
import { leerIdPositivo } from '../../../../utils/routeParams';
export default function EditarVehiculoRemoto() {
  const { id } = useLocalSearchParams<{ id: string }>(); const router = useRouter();
  const numero = leerIdPositivo(id); const [vehiculo, setVehiculo] = useState<VehiculoDto | null>(null);
  const [clientes, setClientes] = useState<ClienteDto[]>([]);
  const [error, setError] = useState(''); const [guardando, setGuardando] = useState(false);
  useEffect(() => {
    if (!numero) { setError('ID incorrecto'); return; }
    let vivo = true;
    Promise.all([vehiculosApi.obtener(numero), clientesApi.listar()])
      .then(([v, c]) => { if (vivo) { setVehiculo(v); setClientes(c); } })
      .catch(e => { if (vivo) setError(e instanceof Error ? e.message : 'Error'); });
    return () => { vivo = false; };
  }, [numero]);
  async function guardar(valor: VehiculoFormValue) {
    if (!vehiculo || valor.clienteId === null || guardando) return;
    setGuardando(true);
    try { await vehiculosApi.editar(vehiculo.id, { ...valor, clienteId: valor.clienteId }, vehiculo.version);
      router.replace('/remoto/vehiculos'); }
    catch (e) { Alert.alert('No se guardó', e instanceof Error ? e.message : 'Error'); }
    finally { setGuardando(false); }
  }
  if (error) return <Text style={{ padding: 20, color: '#B42318' }}>{error}</Text>;
  if (!vehiculo) return <ActivityIndicator />;
  return <><VehicleForm clientes={clientes} valorInicial={vehiculo}
    textoBoton="Actualizar en PostgreSQL" alGuardar={v => void guardar(v)} />
    {guardando && <ActivityIndicator />}</>;
}

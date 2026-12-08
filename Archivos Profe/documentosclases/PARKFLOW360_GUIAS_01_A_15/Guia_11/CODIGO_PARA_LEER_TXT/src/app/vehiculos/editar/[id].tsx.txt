import { useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, Text } from 'react-native';
import { VehicleForm } from '../../../components/VehicleForm';
import { useParking } from '../../../state/ParkingContext';
import { leerIdPositivo } from '../../../utils/routeParams';
export default function EditarVehiculo() {
  const { id } = useLocalSearchParams<{ id: string }>(); const router = useRouter();
  const { clientes, vehiculos, dispatch } = useParking();
  const vehiculo = vehiculos.find(v => v.id === leerIdPositivo(id));
  if (!vehiculo) return <Text style={{ padding: 20 }}>Vehículo inexistente.</Text>;
  return <VehicleForm clientes={clientes} textoBoton="Guardar cambios LOCALES"
    valorInicial={{ clienteId: vehiculo.clienteId, placa: vehiculo.placa,
      marca: vehiculo.marca, modelo: vehiculo.modelo }} alGuardar={valor => {
      if (vehiculos.some(v => v.id !== vehiculo.id && v.placa === valor.placa)) {
        Alert.alert('Conflicto', 'Esa placa ya está asignada.'); return;
      }
      if (valor.clienteId === null) return;
      dispatch({ type: 'VEHICULO_EDITAR', payload: { id: vehiculo.id, clienteId: valor.clienteId,
        placa: valor.placa, marca: valor.marca, modelo: valor.modelo } });
      router.replace('/vehiculos');
    }} />;
}

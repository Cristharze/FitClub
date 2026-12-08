import { Alert } from 'react-native';
import { VehicleForm } from '../../components/VehicleForm';
import { useParking } from '../../state/ParkingContext';
export default function NuevoVehiculo() {
  const { clientes } = useParking();
  return <VehicleForm clientes={clientes} alGuardar={v =>
    Alert.alert('Validación correcta', `${v.placa} pertenece al cliente ${v.clienteId}. Aún no se guarda (Guía 06).`)} />;
}

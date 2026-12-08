import { Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { VehicleForm } from '../../components/VehicleForm';
import { useParking } from '../../state/ParkingContext';
import { siguienteId } from '../../state/parkingReducer';
export default function NuevoVehiculo() {
  const router = useRouter(); const { clientes, vehiculos, dispatch } = useParking();
  return <VehicleForm clientes={clientes} textoBoton="Guardar vehículo LOCAL" alGuardar={valor => {
    if (vehiculos.some(v => v.placa === valor.placa)) {
      Alert.alert('Placa duplicada', 'Ya hay un vehículo con esa placa.'); return;
    }
    if (valor.clienteId === null) return; // Seguridad adicional: ya validado en el formulario.
    dispatch({ type: 'VEHICULO_CREAR', payload: {
      id: siguienteId(vehiculos), clienteId: valor.clienteId,
      placa: valor.placa, marca: valor.marca, modelo: valor.modelo,
    } });
    router.replace('/vehiculos');
  }} />;
}

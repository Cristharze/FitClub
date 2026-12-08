import { useCallback } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { EmptyState } from '../../components/EmptyState';
import { EstadoCarga } from '../../components/EstadoCarga';
import { useCarga } from '../../hooks/useCarga';
import { reservasApi } from '../../infra/http/reservasApi';
import { ESTILOS } from '../../theme/estilos';

export default function MisReservasScreen() {
  const pedir = useCallback(() => reservasApi.mias(), []);
  const { datos, cargando, error, recargar } = useCarga(pedir);

  return (
    <ScrollView contentContainerStyle={ESTILOS.contenido}>
      <Text style={ESTILOS.titulo}>Mis reservas</Text>
      <EstadoCarga cargando={cargando} error={error} alReintentar={recargar} />
      {!cargando && !error && datos && (
        datos.length === 0
          ? <EmptyState mensaje="No tienes reservas." />
          : datos.map((r) => (
            <View key={r.id} style={ESTILOS.tarjeta}>
              <Text style={ESTILOS.tarjetaTitulo}>Reserva #{r.id}</Text>
              <Text style={ESTILOS.dato}>Horario #{r.horarioClaseId}</Text>
              <Text style={ESTILOS.dato}>Fecha: {r.fechaReserva}</Text>
              <Text style={ESTILOS.dato}>Estado: {r.estado}</Text>
            </View>
          ))
      )}
    </ScrollView>
  );
}

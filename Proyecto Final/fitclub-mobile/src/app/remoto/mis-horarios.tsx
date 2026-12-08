import { useCallback, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { CampoTexto } from '../../components/CampoTexto';
import { EmptyState } from '../../components/EmptyState';
import { EstadoCarga } from '../../components/EstadoCarga';
import { fechaDeHoy } from '../../domain/fechas';
import { esFechaValida } from '../../domain/validaciones';
import { useCarga } from '../../hooks/useCarga';
import { horariosApi } from '../../infra/http/horariosApi';
import { ESTILOS } from '../../theme/estilos';

export default function MisHorariosScreen() {
  const [fecha, setFecha] = useState(fechaDeHoy);
  const [fechaConsulta, setFechaConsulta] = useState(fecha);
  const [mensaje, setMensaje] = useState('');
  const pedir = useCallback(() => horariosApi.mios(fechaConsulta), [fechaConsulta]);
  const { datos, cargando, error, recargar } = useCarga(pedir);

  function consultar() {
    if (!esFechaValida(fecha)) {
      setMensaje('Escribe una fecha valida: AAAA-MM-DD.');
      return;
    }
    setMensaje('');
    if (fecha === fechaConsulta) void recargar();
    else setFechaConsulta(fecha);
  }

  return (
    <ScrollView contentContainerStyle={ESTILOS.contenido}>
      <Text style={ESTILOS.titulo}>Mis horarios</Text>
      <CampoTexto etiqueta="Fecha (AAAA-MM-DD)" value={fecha} onChangeText={setFecha} error={mensaje} />
      <Pressable accessibilityRole="button" style={ESTILOS.boton} onPress={consultar}>
        <Text style={ESTILOS.botonTexto}>Consultar</Text>
      </Pressable>
      <EstadoCarga cargando={cargando} error={error} alReintentar={recargar} />
      {!cargando && !error && datos && (
        datos.length === 0
          ? <EmptyState mensaje="No tienes horarios para esta fecha." />
          : datos.map((h) => (
            <View key={h.id} style={ESTILOS.tarjeta}>
              <Text style={ESTILOS.tarjetaTitulo}>Clase #{h.claseId}</Text>
              <Text style={ESTILOS.dato}>{h.fecha}: {h.horaInicio} - {h.horaFin}</Text>
            </View>
          ))
      )}
    </ScrollView>
  );
}

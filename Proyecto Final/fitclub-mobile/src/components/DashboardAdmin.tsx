import { useCallback } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useCarga } from '../hooks/useCarga';
import { membresiasApi } from '../infra/http/membresiasApi';
import { sociosApi } from '../infra/http/sociosApi';
import { ESTILOS } from '../theme/estilos';
import { EstadoCarga } from './EstadoCarga';
import { MetricCard } from './MetricCard';

/** Indicadores reales del gimnasio. Se consultan al volver al menu. */
export function DashboardAdmin() {
  const pedir = useCallback(async () => {
    const [socios, membresias] = await Promise.all([
      sociosApi.listar(),
      membresiasApi.listar(),
    ]);

    const activas = membresias.filter((m) => m.estado === 'ACTIVA');
    const sinMembresias = socios.filter(
      (s) => !membresias.some((m) => m.socioId === s.id),
    );

    return {
      socios: socios.length,
      membresias: membresias.length,
      activas: activas.length,
      sinMembresias: sinMembresias.length,
    };
  }, []);
  const { datos, error, cargando, recargar } = useCarga(pedir);

  return (
    <View>
      <Text style={ESTILOS.subtitulo}>Resumen del gimnasio</Text>
      <EstadoCarga cargando={cargando} error={error} alReintentar={() => void recargar()} />
      {datos && !cargando && !error ? (
        <>
          <View style={styles.metricas}>
            <MetricCard etiqueta="Socios" valor={datos.socios} />
            <MetricCard etiqueta="Membresias" valor={datos.membresias} />
          </View>
          <View style={styles.metricas}>
            <MetricCard etiqueta="Membresias activas" valor={datos.activas} />
            <MetricCard etiqueta="Socios sin membresias" valor={datos.sinMembresias} />
          </View>
          <Pressable
            accessibilityRole="button"
            style={ESTILOS.botonSuave}
            onPress={() => void recargar()}
          >
            <Text style={ESTILOS.botonSuaveTexto}>Actualizar datos</Text>
          </Pressable>
        </>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  metricas: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 10 },
});

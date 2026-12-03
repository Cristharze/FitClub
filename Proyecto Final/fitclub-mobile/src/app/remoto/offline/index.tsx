import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, Text, View } from 'react-native';
import { EmptyState } from '../../../components/EmptyState';
import { mensajeDeError } from '../../../infra/http/apiClient';
import type { Socio } from '../../../models/fitclub';
import {
  descargarSocios,
  listarCache,
  listarPendientes,
  sincronizarPendientes,
  type Pendiente,
} from '../../../offline/cache';
import { ESTILOS } from '../../../theme/estilos';
import { PALETTE } from '../../../theme/palette';

export default function SinConexionScreen() {
  const router = useRouter();
  const [socios, setSocios] = useState<Socio[]>([]);
  const [pendientes, setPendientes] = useState<Pendiente[]>([]);
  const [trabajando, setTrabajando] = useState(false);
  const [mensaje, setMensaje] = useState('Esta copia se puede leer sin conexion.');

  const cargar = useCallback(async () => {
    try {
      setSocios(await listarCache());
      setPendientes(await listarPendientes());
    } catch (e) {
      setMensaje(mensajeDeError(e));
    }
  }, []);
  useFocusEffect(
    useCallback(() => {
      void cargar();
    }, [cargar]),
  );

  async function ejecutar(accion: () => Promise<string>) {
    setTrabajando(true);
    try {
      setMensaje(await accion());
    } catch (e) {
      setMensaje(mensajeDeError(e));
    } finally {
      await cargar();
      setTrabajando(false);
    }
  }

  const descargar = async () => `${await descargarSocios()} socios descargados.`;
  const sincronizar = async () => {
    const { aplicados, fallidos } = await sincronizarPendientes();
    return [`${aplicados} cambios aplicados.`, ...fallidos].join('\n');
  };

  return (
    <FlatList
      contentContainerStyle={ESTILOS.contenido}
      data={socios}
      keyExtractor={(s) => String(s.id)}
      ListHeaderComponent={
        <View>
          <Text style={ESTILOS.titulo}>Copia local (SQLite)</Text>
          <Text style={ESTILOS.dato}>Cambios pendientes: {pendientes.length}</Text>
          <Pressable
            accessibilityRole="button"
            disabled={trabajando}
            onPress={() => void ejecutar(descargar)}
            style={ESTILOS.boton}
          >
            <Text style={ESTILOS.botonTexto}>Descargar socios del servidor</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            disabled={trabajando}
            onPress={() => void ejecutar(sincronizar)}
            style={ESTILOS.boton}
          >
            <Text style={ESTILOS.botonTexto}>Sincronizar cambios pendientes</Text>
          </Pressable>
          {trabajando ? <ActivityIndicator color={PALETTE.acento} /> : null}
          <Text style={ESTILOS.dato}>{mensaje}</Text>
        </View>
      }
      renderItem={({ item }) => {
        const pendiente = pendientes.find((p) => p.socioId === item.id);
        return (
          <Pressable
            accessibilityRole="button"
            style={ESTILOS.tarjeta}
            onPress={() =>
              router.push({ pathname: '/remoto/offline/[id]', params: { id: String(item.id) } })
            }
          >
            <Text style={ESTILOS.tarjetaTitulo}>{item.nombre}</Text>
            <Text style={ESTILOS.dato}>{item.email}</Text>
            {pendiente ? (
              <Text style={ESTILOS.dato}>PENDIENTE de enviar: {pendiente.cambio.nombre}</Text>
            ) : null}
          </Pressable>
        );
      }}
      ListEmptyComponent={<EmptyState mensaje="La copia esta vacia. Descarga con conexion." />}
    />
  );
}

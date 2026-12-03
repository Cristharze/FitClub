import * as ImagePicker from 'expo-image-picker';
import { useCallback, useState } from 'react';
import { ActivityIndicator, Alert, Image, Linking, Pressable, ScrollView, Text } from 'react-native';
import { EstadoCarga } from '../../components/EstadoCarga';
import { SelectorOpciones } from '../../components/SelectorOpciones';
import { revisarFoto, type FotoElegida } from '../../domain/fotos';
import { useCarga } from '../../hooks/useCarga';
import { useEnvio } from '../../hooks/useEnvio';
import { enviarFotoSocio } from '../../infra/http/fotosApi';
import { sociosApi } from '../../infra/http/sociosApi';
import { ESTILOS } from '../../theme/estilos';
import { PALETTE } from '../../theme/palette';

export default function FotosScreen() {
  const pedir = useCallback(() => sociosApi.listar(), []);
  const { datos: socios, error, cargando, recargar } = useCarga(pedir);
  const [socioId, setSocioId] = useState<number | null>(null);
  const [foto, setFoto] = useState<FotoElegida | null>(null);
  const [estado, setEstado] = useState('Elige un socio y una imagen.');
  const [sinPermiso, setSinPermiso] = useState(false);
  const { enviando, enviar } = useEnvio();

  function elegirSocio(id: number) {
    setSocioId(id);
    setFoto(null);
    setEstado('Elige una imagen.');
  }

  function elegirImagen(origen: 'camara' | 'galeria') {
    if (!socioId) {
      Alert.alert('Primero', 'Selecciona un socio.');
      return;
    }
    void enviar('No se pudo abrir la imagen', async () => {
      if (origen === 'camara') {
        // El permiso se pide recien aqui, cuando se va a usar la camara.
        const permiso = await ImagePicker.requestCameraPermissionsAsync();
        setSinPermiso(!permiso.granted);
        if (!permiso.granted) {
          setEstado('Permiso de camara denegado. Puedes usar la galeria.');
          return;
        }
      }
      const opciones: ImagePicker.ImagePickerOptions = { mediaTypes: ['images'], quality: 0.7 };
      const resultado =
        origen === 'camara'
          ? await ImagePicker.launchCameraAsync(opciones)
          : await ImagePicker.launchImageLibraryAsync(opciones);
      const elegida = resultado.assets?.[0];
      if (resultado.canceled || !elegida) return;
      const revision = revisarFoto(elegida);
      if ('error' in revision) {
        setFoto(null);
        setEstado(revision.error);
        return;
      }
      setFoto(revision.foto);
      setEstado('Vista previa local: todavia no se envio.');
    });
  }

  function subir() {
    if (!socioId || !foto) return;
    void enviar('No se pudo subir la foto', async () => {
      const respuesta = await enviarFotoSocio(socioId, foto);
      setEstado(`El servidor guardo ${respuesta.filename} (${respuesta.size} bytes).`);
    });
  }

  return (
    <ScrollView contentContainerStyle={ESTILOS.contenido}>
      <Text style={ESTILOS.titulo}>Foto de un socio</Text>
      <EstadoCarga cargando={cargando} error={error} alReintentar={() => void recargar()} />
      {socios ? (
        <SelectorOpciones
          etiqueta="Socio"
          opciones={socios.map((s) => ({ id: s.id, texto: s.nombre }))}
          elegido={socioId}
          alElegir={elegirSocio}
        />
      ) : null}
      <Pressable
        accessibilityRole="button"
        disabled={enviando}
        onPress={() => elegirImagen('galeria')}
        style={ESTILOS.botonSuave}
      >
        <Text style={ESTILOS.botonSuaveTexto}>Elegir de la galeria</Text>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        disabled={enviando}
        onPress={() => elegirImagen('camara')}
        style={ESTILOS.botonSuave}
      >
        <Text style={ESTILOS.botonSuaveTexto}>Tomar fotografia</Text>
      </Pressable>
      {sinPermiso ? (
        <Pressable
          accessibilityRole="button"
          onPress={() => void Linking.openSettings()}
          style={ESTILOS.peligro}
        >
          <Text style={ESTILOS.peligroTexto}>Abrir ajustes del permiso</Text>
        </Pressable>
      ) : null}
      {foto ? (
        <Image
          accessibilityLabel="Vista previa de la foto elegida"
          source={{ uri: foto.uri }}
          style={{ width: '100%', height: 210, marginTop: 15 }}
          resizeMode="contain"
        />
      ) : null}
      <Text style={ESTILOS.dato}>{estado}</Text>
      {enviando ? <ActivityIndicator color={PALETTE.acento} /> : null}
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ disabled: !foto || enviando }}
        disabled={!foto || enviando}
        onPress={subir}
        style={[ESTILOS.boton, !foto && { opacity: 0.4 }]}
      >
        <Text style={ESTILOS.botonTexto}>Subir al servidor</Text>
      </Pressable>
    </ScrollView>
  );
}

import { useEffect, useState } from 'react';
import * as ImagePicker from 'expo-image-picker';
import { ActivityIndicator, Alert, Image, Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { vehiculosApi, type VehiculoDto } from '../../infra/http/vehiculosApi';
import { enviarFotoVehiculo } from '../../infra/http/fotosApi';
import { PALETTE } from '../../theme/palette';
export default function FotosVehiculos() {
  const [vehiculos, setVehiculos] = useState<VehiculoDto[]>([]);
  const [id, setId] = useState<number | null>(null);
  const [imagen, setImagen] = useState<ImagePicker.ImagePickerAsset | null>(null);
  const [estado, setEstado] = useState('Selecciona un vehículo y una imagen.');
  const [ocupado, setOcupado] = useState(false);
  useEffect(() => {
    let activo = true;
    vehiculosApi.listar().then(lista => { if (activo) setVehiculos(lista); })
      .catch(e => { if (activo) setEstado(e instanceof Error ? e.message : 'Error de red'); });
    return () => { activo = false; };
  }, []);
  async function elegir(origen: 'camara' | 'galeria') {
    if (!id) { Alert.alert('Primero', 'Selecciona un vehículo.'); return; }
    if (origen === 'camara') {
      const permiso = await ImagePicker.requestCameraPermissionsAsync();
      if (!permiso.granted) { setEstado('Permiso de cámara denegado.'); return; }
    }
    // Galería: el selector del sistema permite escoger imágenes sin acceso indiscriminado.
    const resultado = origen === 'camara'
      ? await ImagePicker.launchCameraAsync({ mediaTypes: ['images'], quality: 0.7 })
      : await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.7 });
    if (!resultado.canceled && resultado.assets.length > 0) {
      setImagen(resultado.assets[0]); setEstado('Vista previa local; todavía no se envió.');
    }
  }
  async function subir() {
    if (!id || !imagen || ocupado) return;
    setOcupado(true);
    try {
      const resultado = await enviarFotoVehiculo(id, imagen.uri, imagen.mimeType ?? 'image/jpeg');
      setEstado(`Servidor guardó ${resultado.filename} (${resultado.size} bytes).`);
    } catch (e) { setEstado(e instanceof Error ? e.message : 'Error inesperado'); }
    finally { setOcupado(false); }
  }
  return <ScrollView contentContainerStyle={styles.contenido}>
    <Text style={styles.titulo}>Foto de un vehículo remoto</Text>
    <Text style={styles.ayuda}>El emulador puede no tener cámara disponible; utiliza Galería o un dispositivo real.</Text>
    {vehiculos.map(v => <Pressable key={v.id} onPress={() => { setId(v.id); setImagen(null); }}
      style={[styles.opcion, id === v.id && styles.elegido]}>
      <Text>{id === v.id ? '◉ ' : '○ '}{v.placa} · ID {v.id}</Text></Pressable>)}
    <Pressable style={styles.boton} onPress={() => void elegir('galeria')}><Text style={styles.blanco}>Seleccionar imagen de galería</Text></Pressable>
    <Pressable style={styles.boton} onPress={() => void elegir('camara')}><Text style={styles.blanco}>Tomar fotografía</Text></Pressable>
    {imagen && <Image source={{ uri: imagen.uri }} style={styles.foto} resizeMode="contain" />}
    <Pressable style={styles.boton} disabled={!imagen || ocupado} onPress={() => void subir()}>
      <Text style={styles.blanco}>Subir imagen al backend</Text></Pressable>
    {ocupado && <ActivityIndicator />}
    <Text style={styles.ayuda}>{estado}</Text>
  </ScrollView>;
}
const styles = StyleSheet.create({ contenido: { padding: 18, paddingBottom: 45 },
  titulo: { fontSize: 22, fontWeight: '800', color: PALETTE.principal },
  ayuda: { color: PALETTE.secundario, marginVertical: 12, lineHeight: 23 },
  opcion: { borderColor: PALETTE.borde, backgroundColor: '#fff', borderWidth: 1, padding: 12, borderRadius: 9, marginTop: 8 },
  elegido: { borderColor: PALETTE.acento, backgroundColor: PALETTE.acentoClaro },
  boton: { backgroundColor: PALETTE.acento, padding: 14, borderRadius: 12, marginTop: 12 },
  blanco: { color: '#fff', fontWeight: '800', textAlign: 'center' },
  foto: { width: '100%', height: 210, marginTop: 15 },
});

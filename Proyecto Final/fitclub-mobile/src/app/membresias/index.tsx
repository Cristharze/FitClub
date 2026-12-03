import { Link } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { MembresiaNavegable } from '../../components/MembresiaNavegable';
import { useFitClub } from '../../state/FitClubContext';
import { PALETTE } from '../../theme/palette';

/** Ruta /membresias : catalogo local de membresias. */
export default function MembresiasScreen() {
  const { socios, membresias } = useFitClub();
  return (
    <FlatList
      data={membresias}
      keyExtractor={(membresia) => String(membresia.id)}
      contentContainerStyle={styles.contenido}
      ListHeaderComponent={
        <View style={styles.encabezado}>
          <Text style={styles.titulo}>Todas las membresias</Text>
          <Text style={styles.ayuda}>Toca una tarjeta para consultar su detalle.</Text>
          <Link href="/membresias/nuevo" asChild>
            <Pressable style={styles.boton} accessibilityRole="link">
              <Text style={styles.botonTexto}>+ Nueva membresia</Text>
            </Pressable>
          </Link>
        </View>
      }
      renderItem={({ item }) => {
        const propietario = socios.find((s) => s.id === item.socioId);
        return (
          <MembresiaNavegable
            membresia={item}
            nombreSocio={propietario?.nombre ?? 'Socio no encontrado'}
          />
        );
      }}
      ListFooterComponent={
        <Text style={styles.pie}>Membresias locales de demostracion.</Text>
      }
    />
  );
}

const styles = StyleSheet.create({
  contenido: { padding: 18, paddingBottom: 35 },
  encabezado: { marginBottom: 14 },
  titulo: { fontSize: 23, fontWeight: '800', color: PALETTE.principal },
  ayuda: { marginTop: 10, color: PALETTE.secundario, lineHeight: 21 },
  boton: { marginTop: 14, padding: 15, backgroundColor: PALETTE.acento, borderRadius: 12 },
  botonTexto: { textAlign: 'center', color: PALETTE.sobreAcento, fontWeight: '800' },
  pie: { color: PALETTE.acento, textAlign: 'center', marginTop: 10 },
});

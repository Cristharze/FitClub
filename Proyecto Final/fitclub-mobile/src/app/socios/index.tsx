import { Link, useRouter } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SocioCard } from '../../components/SocioCard';
import { membresiasDe } from '../../domain/reglas';
import { useFitClub } from '../../state/FitClubContext';
import { PALETTE } from '../../theme/palette';

/** Ruta /socios : lista de socios. */
export default function SociosScreen() {
  const router = useRouter();
  const { socios, membresias } = useFitClub();
  return (
    <FlatList
      data={socios}
      keyExtractor={(socio) => String(socio.id)}
      contentContainerStyle={styles.contenido}
      ListHeaderComponent={
        <View style={styles.encabezado}>
          <Text style={styles.titulo}>Socios registrados</Text>
          <Text style={styles.ayuda}>
            Selecciona un socio. Se abrira otra pantalla con su detalle.
          </Text>
          <Link href="/socios/nuevo" asChild>
            <Pressable style={styles.boton} accessibilityRole="link">
              <Text style={styles.botonTexto}>+ Nuevo socio</Text>
            </Pressable>
          </Link>
        </View>
      }
      renderItem={({ item }) => (
        <SocioCard
          socio={item}
          cantidadMembresias={membresiasDe(item.id, membresias).length}
          seleccionado={false}
          alSeleccionar={() =>
            router.push({
              pathname: '/socios/[id]',
              params: { id: String(item.id) },
            })
          }
        />
      )}
      ListEmptyComponent={<Text style={styles.ayuda}>No hay socios. Crea el primero.</Text>}
      ListFooterComponent={
        <Text style={styles.pie}>Estos datos son locales, no vienen del backend.</Text>
      }
    />
  );
}

const styles = StyleSheet.create({
  contenido: { padding: 18, paddingBottom: 35 },
  encabezado: { marginBottom: 12 },
  titulo: { fontSize: 23, fontWeight: '800', color: PALETTE.principal },
  ayuda: { marginTop: 10, color: PALETTE.secundario, lineHeight: 22 },
  boton: { marginTop: 14, padding: 15, backgroundColor: PALETTE.acento, borderRadius: 12 },
  botonTexto: { textAlign: 'center', color: PALETTE.sobreAcento, fontWeight: '800' },
  pie: { textAlign: 'center', color: PALETTE.acento, marginTop: 14, fontSize: 13 },
});

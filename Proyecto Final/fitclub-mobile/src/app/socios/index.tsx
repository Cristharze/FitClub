import { useRouter } from 'expo-router';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SocioCard } from '../../components/SocioCard';
import { MEMBRESIAS, SOCIOS } from '../../data/demoData';
import { PALETTE } from '../../theme/palette';

/** Ruta /socios : lista de socios. */
export default function SociosScreen() {
  const router = useRouter();
  return (
    <FlatList
      data={SOCIOS}
      keyExtractor={(socio) => String(socio.id)}
      contentContainerStyle={styles.contenido}
      ListHeaderComponent={
        <View style={styles.encabezado}>
          <Text style={styles.titulo}>Socios registrados</Text>
          <Text style={styles.ayuda}>
            Selecciona un socio. Se abrira otra pantalla con su detalle.
          </Text>
        </View>
      }
      renderItem={({ item }) => (
        <SocioCard
          socio={item}
          cantidadMembresias={MEMBRESIAS.filter((m) => m.socioId === item.id).length}
          seleccionado={false}
          alSeleccionar={() =>
            router.push({
              pathname: '/socios/[id]',
              params: { id: String(item.id) },
            })
          }
        />
      )}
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
  pie: { textAlign: 'center', color: PALETTE.acento, marginTop: 14, fontSize: 13 },
});

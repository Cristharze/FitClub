import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { EmptyState } from './src/components/EmptyState';
import { MembresiaCard } from './src/components/MembresiaCard';
import { MetricCard } from './src/components/MetricCard';
import { SocioCard } from './src/components/SocioCard';
import { TabSelector } from './src/components/TabSelector';
import { MEMBRESIAS, SOCIOS } from './src/data/demoData';
import type { Seccion } from './src/models/fitclub';
import { PALETTE } from './src/theme/palette';

export default function App() {
  const [seccion, setSeccion] = useState<Seccion>('socios');
  const [socioId, setSocioId] = useState<number | null>(null);

  const socioElegido = SOCIOS.find((s) => s.id === socioId) ?? null;
  const membresiasElegidas = socioElegido
    ? MEMBRESIAS.filter((m) => m.socioId === socioElegido.id)
    : [];

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.pantalla} edges={['top', 'bottom']}>
        <StatusBar style="dark" />
        <ScrollView contentContainerStyle={styles.contenido}>
          <Text style={styles.sobreTitulo}>PROGRAMACION APLICADA</Text>
          <Text style={styles.titulo}>FitClub</Text>
          <Text style={styles.subtitulo}>
            Guia 02: componentes, props, estado y estilos.
          </Text>

          <View style={styles.indicadores}>
            <MetricCard etiqueta="Socios de ejemplo" valor={SOCIOS.length} />
            <MetricCard etiqueta="Membresias de ejemplo" valor={MEMBRESIAS.length} />
          </View>

          <Text style={styles.seccionTitulo}>Explorar informacion</Text>
          <TabSelector actual={seccion} alCambiar={setSeccion} />

          {seccion === 'socios' ? (
            <View style={styles.grupo}>
              <Text style={styles.ayuda}>
                Toca un socio para ver su relacion con las membresias.
              </Text>
              {SOCIOS.map((socio) => (
                <SocioCard
                  key={socio.id}
                  socio={socio}
                  cantidadMembresias={
                    MEMBRESIAS.filter((m) => m.socioId === socio.id).length
                  }
                  seleccionado={socioId === socio.id}
                  alSeleccionar={() => setSocioId(socio.id)}
                />
              ))}

              {socioElegido && (
                <View style={styles.detallePanel}>
                  <Text style={styles.detalleTitulo}>
                    Membresias de {socioElegido.nombre}
                  </Text>
                  {membresiasElegidas.length === 0 ? (
                    <EmptyState mensaje="Este socio no tiene membresias en los datos de ejemplo." />
                  ) : (
                    membresiasElegidas.map((membresia) => (
                      <MembresiaCard
                        key={membresia.id}
                        membresia={membresia}
                        nombreSocio={socioElegido.nombre}
                      />
                    ))
                  )}
                </View>
              )}
            </View>
          ) : (
            <View style={styles.grupo}>
              <Text style={styles.ayuda}>
                Esta lista muestra las cinco membresias de demostracion.
              </Text>
              {MEMBRESIAS.map((membresia) => {
                const propietario = SOCIOS.find((s) => s.id === membresia.socioId);
                return (
                  <MembresiaCard
                    key={membresia.id}
                    membresia={membresia}
                    nombreSocio={propietario?.nombre ?? 'Socio no encontrado'}
                  />
                );
              })}
            </View>
          )}

          <Text style={styles.aviso}>
            IMPORTANTE: son datos locales inventados; no hay API REST ni PostgreSQL.
          </Text>
          <Text style={styles.pie}>Socio (1) - Membresia (N)</Text>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: PALETTE.fondo },
  contenido: { paddingHorizontal: 18, paddingTop: 20, paddingBottom: 48 },
  sobreTitulo: { color: PALETTE.acento, fontSize: 12, fontWeight: '800' },
  titulo: { color: PALETTE.principal, fontSize: 32, fontWeight: '800', marginTop: 7 },
  subtitulo: { color: PALETTE.secundario, marginTop: 8, fontSize: 15 },
  indicadores: { flexDirection: 'row', gap: 12, marginTop: 22 },
  seccionTitulo: {
    marginTop: 26,
    fontSize: 19,
    fontWeight: '800',
    color: PALETTE.principal,
  },
  grupo: { marginTop: 16 },
  ayuda: { color: PALETTE.secundario, marginBottom: 13, lineHeight: 21 },
  detallePanel: {
    backgroundColor: PALETTE.fondo,
    paddingTop: 12,
    borderTopWidth: 1,
    borderColor: PALETTE.borde,
  },
  detalleTitulo: {
    color: PALETTE.principal,
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 12,
  },
  aviso: { marginTop: 18, color: PALETTE.acento, lineHeight: 21, fontSize: 13 },
  pie: { marginTop: 23, textAlign: 'center', color: PALETTE.secundario },
});

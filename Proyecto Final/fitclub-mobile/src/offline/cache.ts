import * as SQLite from 'expo-sqlite';
import { decidirEnvio } from '../domain/sincronizacion';
import type { SocioFormValue } from '../domain/validaciones';
import { ApiError, mensajeDeError } from '../infra/http/apiClient';
import { sociosApi } from '../infra/http/sociosApi';
import type { Socio } from '../models/fitclub';

export type Pendiente = { socioId: number; cambio: SocioFormValue; base: SocioFormValue };

type FilaPendiente = {
  socio_id: number;
  nombre: string;
  email: string;
  telefono: string;
  base_nombre: string;
  base_email: string;
  base_telefono: string;
};

let cacheId: string | null = null;
let apertura: Promise<SQLite.SQLiteDatabase> | null = null;

/** Cada inicio de sesion tiene su propia copia y cola. */
export function seleccionarCache(id: string | null) {
  if (cacheId !== id) {
    cacheId = id;
    apertura = null;
  }
}

async function abrir(id: string) {
  const db = await SQLite.openDatabaseAsync(`fitclub_${id}.db`);
  // execAsync solo con SQL fijo. Los datos del usuario van siempre como parametros (?).
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS socios_cache (
      id INTEGER PRIMARY KEY, nombre TEXT NOT NULL, email TEXT NOT NULL,
      telefono TEXT NOT NULL, fechaRegistro TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS cambios_pendientes (
      socio_id INTEGER PRIMARY KEY, nombre TEXT NOT NULL, email TEXT NOT NULL,
      telefono TEXT NOT NULL, base_nombre TEXT NOT NULL, base_email TEXT NOT NULL,
      base_telefono TEXT NOT NULL
    );
  `);
  return db;
}

function baseDeDatos() {
  if (!cacheId) throw new Error('No hay sesion para acceder a la copia local.');
  const id = cacheId;
  apertura ??= abrir(id).catch((error) => {
    if (cacheId === id) apertura = null;
    throw error;
  });
  return apertura;
}

async function guardarEnCache(db: SQLite.SQLiteDatabase, s: Socio) {
  await db.runAsync(
    'INSERT OR REPLACE INTO socios_cache(id, nombre, email, telefono, fechaRegistro) VALUES (?, ?, ?, ?, ?)',
    s.id, s.nombre, s.email, s.telefono, s.fechaRegistro ?? '',
  );
}

export async function listarCache(): Promise<Socio[]> {
  const db = await baseDeDatos();
  return db.getAllAsync<Socio>('SELECT * FROM socios_cache ORDER BY nombre');
}

export async function buscarEnCache(id: number): Promise<Socio | null> {
  const db = await baseDeDatos();
  return db.getFirstAsync<Socio>('SELECT * FROM socios_cache WHERE id = ?', id);
}

/** Reemplaza la copia local por la del servidor. No toca los cambios pendientes. */
export async function descargarSocios(): Promise<number> {
  const id = cacheId;
  const db = await baseDeDatos();
  const remotos = await sociosApi.listar();
  if (cacheId !== id) throw new Error('Cambio la sesion.');
  await db.withTransactionAsync(async () => {
    await db.runAsync('DELETE FROM socios_cache');
    for (const socio of remotos) await guardarEnCache(db, socio);
  });
  return remotos.length;
}

export async function listarPendientes(): Promise<Pendiente[]> {
  const db = await baseDeDatos();
  return leerPendientes(db);
}

async function leerPendientes(db: SQLite.SQLiteDatabase): Promise<Pendiente[]> {
  const filas = await db.getAllAsync<FilaPendiente>('SELECT * FROM cambios_pendientes ORDER BY socio_id');
  return filas.map((f) => ({
    socioId: f.socio_id,
    cambio: { nombre: f.nombre, email: f.email, telefono: f.telefono },
    base: { nombre: f.base_nombre, email: f.base_email, telefono: f.base_telefono },
  }));
}

/** Guarda la intencion de cambio. Si ya habia una, conserva la base original. */
export async function dejarPendiente(socio: Socio, cambio: SocioFormValue): Promise<void> {
  const db = await baseDeDatos();
  await db.runAsync(
    `INSERT INTO cambios_pendientes
       (socio_id, nombre, email, telefono, base_nombre, base_email, base_telefono)
     VALUES (?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(socio_id) DO UPDATE SET
       nombre = excluded.nombre, email = excluded.email, telefono = excluded.telefono`,
    socio.id, cambio.nombre, cambio.email, cambio.telefono,
    socio.nombre, socio.email, socio.telefono,
  );
}

export async function descartarPendiente(socioId: number): Promise<void> {
  const db = await baseDeDatos();
  await db.runAsync('DELETE FROM cambios_pendientes WHERE socio_id = ?', socioId);
}

/** Envio manual. Un cambio rechazado NUNCA se borra de la cola. */
export async function sincronizarPendientes(): Promise<{ aplicados: number; fallidos: string[] }> {
  const id = cacheId;
  const db = await baseDeDatos();
  let aplicados = 0;
  const fallidos: string[] = [];
  for (const p of await leerPendientes(db)) {
    if (cacheId !== id) break;
    try {
      let servidor = await sociosApi.obtener(p.socioId);
      const decision = decidirEnvio(p.base, p.cambio, servidor);
      if (decision === 'CONFLICTO') {
        fallidos.push(`${p.cambio.nombre}: otra persona lo cambio en el servidor.`);
        continue;
      }
      if (cacheId !== id) break;
      if (decision === 'ENVIAR') servidor = await sociosApi.editar(p.socioId, p.cambio);
      if (cacheId !== id) break;
      await guardarEnCache(db, servidor);
      await db.runAsync('DELETE FROM cambios_pendientes WHERE socio_id = ?', p.socioId);
      aplicados += 1;
    } catch (error) {
      fallidos.push(`${p.cambio.nombre}: ${mensajeDeError(error)}`);
      // Sin red o sin sesion no tiene sentido seguir con los demas.
      if (!(error instanceof ApiError) || error.status === 401) break;
    }
  }
  return { aplicados, fallidos };
}

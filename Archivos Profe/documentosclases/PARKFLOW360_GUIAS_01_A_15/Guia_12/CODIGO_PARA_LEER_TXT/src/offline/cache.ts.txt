import * as SQLite from 'expo-sqlite';
import type { ClienteDto } from '../infra/http/clientesApi';
import { clientesApi } from '../infra/http/clientesApi';
type Fila = { id: number; nombre: string; correo: string; activo: number; version: number };
type ColaFila = { cliente_id: number; nombre: string; correo: string; activo: number; version: number };
let dbPromise: ReturnType<typeof SQLite.openDatabaseAsync> | null = null;
async function database() {
  if (!dbPromise) dbPromise = SQLite.openDatabaseAsync('parkflow_aula.db');
  return dbPromise;
}
function mapear(fila: Fila): ClienteDto {
  return { ...fila, activo: fila.activo === 1 };
}
/** execAsync solo para SQL constante. Los valores ingresan por parámetros (?). */
export async function iniciarCache(): Promise<void> {
  const db = await database();
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS cached_clients (
      id INTEGER PRIMARY KEY, nombre TEXT NOT NULL, correo TEXT NOT NULL,
      activo INTEGER NOT NULL, version INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS pending_updates (
      cliente_id INTEGER PRIMARY KEY, nombre TEXT NOT NULL, correo TEXT NOT NULL,
      activo INTEGER NOT NULL, version INTEGER NOT NULL
    );
    PRAGMA user_version = 1;
  `);
}
export async function listarCache(): Promise<ClienteDto[]> {
  await iniciarCache(); const db = await database();
  const filas = await db.getAllAsync<Fila>('SELECT * FROM cached_clients ORDER BY nombre');
  return filas.map(mapear);
}
export async function descargarClientes(): Promise<number> {
  const remotos = await clientesApi.listar();
  await iniciarCache(); const db = await database();
  for (const c of remotos) {
    await db.runAsync(`INSERT OR REPLACE INTO cached_clients(id,nombre,correo,activo,version)
      VALUES(?,?,?,?,?)`, c.id, c.nombre, c.correo, c.activo ? 1 : 0, c.version);
  }
  return remotos.length;
}
export async function dejarPendiente(cliente: ClienteDto): Promise<void> {
  await iniciarCache(); const db = await database();
  await db.runAsync(`INSERT OR REPLACE INTO pending_updates(cliente_id,nombre,correo,activo,version)
    VALUES (?,?,?,?,?)`, cliente.id, cliente.nombre, cliente.correo,
    cliente.activo ? 1 : 0, cliente.version);
}
export async function contarPendientes(): Promise<number> {
  await iniciarCache(); const db = await database();
  const fila = await db.getFirstAsync<{ total: number }>('SELECT COUNT(*) AS total FROM pending_updates');
  return fila?.total ?? 0;
}
export async function sincronizarPendientes(): Promise<{ correctos: number; fallidos: string[] }> {
  await iniciarCache(); const db = await database();
  const pendientes = await db.getAllAsync<ColaFila>('SELECT * FROM pending_updates ORDER BY cliente_id');
  let correctos = 0; const fallidos: string[] = [];
  for (const p of pendientes) {
    try {
      const actualizado = await clientesApi.editar(p.cliente_id,
        { nombre: p.nombre, correo: p.correo, activo: p.activo === 1 }, p.version);
      await db.runAsync('DELETE FROM pending_updates WHERE cliente_id = ?', p.cliente_id);
      await db.runAsync(`INSERT OR REPLACE INTO cached_clients(id,nombre,correo,activo,version)
        VALUES(?,?,?,?,?)`, actualizado.id, actualizado.nombre, actualizado.correo,
        actualizado.activo ? 1 : 0, actualizado.version);
      correctos++;
    } catch (e) {
      fallidos.push(`Cliente ${p.cliente_id}: ${e instanceof Error ? e.message : 'Error'}`);
      // NO eliminamos el cambio rechazado: un 409 exige resolución manual.
    }
  }
  return { correctos, fallidos };
}

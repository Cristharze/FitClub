# Control de calidad - FitClub movil

## Niveles
- Unitario: reglas y reducer con Vitest, sin red ni Android (carpeta tests).
- Integracion: la app llama al backend real; se revisan codigos HTTP y DTO.
- Extremo a extremo (manual): pantalla, API y PostgreSQL, con evidencias.
- Seguridad: sin token o token falso = 401; rol sin permiso = 403.

## Secuencia minima
1. `npm run typecheck`
2. `npm test` y anotar cuantas pruebas pasan.
3. `npx expo-doctor` y anotar advertencias.
4. Encender PostgreSQL y el backend.
5. Abrir el emulador y `npx expo start --clear`.
6. Crear un socio y comprobarlo en la web o en la base.
7. Crear dos membresias para ese socio y cancelar una.
8. Apagar el backend: debe salir un mensaje de red, no "el socio no existe".
9. Probar la copia sin conexion y la cola de pendientes.
10. Pedir el permiso de camara solo al usar la camara.

## Evidencias
Por cada prueba: identificador, condicion inicial, pasos, resultado esperado,
resultado obtenido, captura y correccion. Nunca incluir tokens ni contrasenas.

| Id | Prueba | Esperado | Obtenido | Fecha |
|----|--------|----------|----------|-------|
|    |        |          |          |       |

## Verificaciones adicionales de V3 antes de la APK

- [ ] Guardar IP de la PC, probar /health, cerrar y reabrir; debe conservarse.
- [ ] Probar dirección 10.0.2.2 en Pixel 7 y la IP LAN en dispositivo físico.
- [ ] Probar una IP incorrecta: error controlado; volver a guardar la correcta.
- [ ] Iniciar sesión con ADMINISTRADOR, RECEPCION, SOCIO e INSTRUCTOR.
- [ ] Verificar menús, botones DELETE y bloqueo al navegar a rutas ajenas.
- [ ] Verificar consultas propias con datos de prueba de socio/instructor asociados.
- [ ] Verificar 401 sin JWT y 403 con rol no autorizado en Swagger, sin exponer el JWT.
- [ ] Cerrar sesión y pulsar Atrás: no deben reaparecer pantallas privadas.
- [ ] Cambiar servidor con sesión: debe cerrar sesión, sin reutilizar el JWT.
- [ ] Probar copia SQLite, reinicio sin red, cambios pendientes y sincronización;
      verificar que otra sesión no pueda ver la copia anterior.
- [ ] Ejecutar `npm.cmd test`: se esperan 34 casos, incluidos los 10 nuevos.
- [ ] Probar foto y CRUD real con backend actualizado.
- [ ] Instalar APK V3 y abrir sin Metro ni Expo Go.

## Actualización Usuarios

Se añaden 9 casos a los 34 originales: total 43. Comprobados mediante Node con
aserciones equivalentes (43/43); sintaxis e imports relativos: 94 archivos sin errores.
TypeScript estricto del nuevo dominio/modelos y permisos: correcto. Falta ejecutar
Vitest real, typecheck completo, Expo Doctor y las pruebas funcionales Android.

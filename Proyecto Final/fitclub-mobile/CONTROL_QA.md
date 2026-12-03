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

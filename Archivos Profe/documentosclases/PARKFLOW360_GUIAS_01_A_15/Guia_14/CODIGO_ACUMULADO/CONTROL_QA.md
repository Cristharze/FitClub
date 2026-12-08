# CONTROL DE CALIDAD - PARKFLOW360

## Niveles distintos
- Unitario: pruebas TypeScript de validación, sin red ni Android.
- Integración: móvil llama Spring Boot real, verifica status y DTO.
- End-to-end manual: recorre UI, REST y PostgreSQL con evidencias.
- Seguridad: token inválido => 401; acceso prohibido => 403 cuando aplica.

## Secuencia mínima reproducible
1. `npx tsc --noEmit` y documentar errores.
2. `npx vitest run` y capturar conteo aprobado.
3. `npx expo-doctor` y registrar advertencias de compatibilidad.
4. Arrancar PostgreSQL y Spring Boot de referencia.
5. Abrir emulador y ejecutar `npx expo start --clear`.
6. Crear cliente remoto, guardar su ID y verificar en el backend.
7. Crear dos vehículos con el mismo clienteId, rechazar placas duplicadas.
8. Apagar backend; verificar mensaje de red, sin afirmar «no existe el cliente».
9. Acceder con token vencido o falso; documentar HTTP 401.
10. Probar cache y cola SQLite con conexión deshabilitada.
11. Solicitar permiso de cámara únicamente cuando se usa la cámara.

## Evidencias
Identificador de prueba, precondiciones, procedimiento, resultado esperado,
resultado obtenido, captura y corrección. Nunca subir tokens ni credenciales.

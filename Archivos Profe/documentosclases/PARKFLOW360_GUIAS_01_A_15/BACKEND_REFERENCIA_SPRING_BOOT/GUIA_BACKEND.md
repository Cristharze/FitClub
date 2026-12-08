# Backend de referencia reproducible - Spring Boot + PostgreSQL

Este proyecto es exclusivo de laboratorio y acompaña las Guías 08-15.
Puede convivir con el backend hexagonal del estudiante: NO sustituir su proyecto si ya funciona.

## Requisitos
- JDK 21 (comprobar con `java -version`)
- Apache Maven 3.9+ (`mvn -version`)
- Docker Desktop opcional con Docker Compose
- Puerto 8080 libre; Docker PostgreSQL expuesto en puerto 5433

## Arranque en Windows PowerShell
1. Abrir esta carpeta (`pom.xml` visible) en IntelliJ IDEA.
2. Terminal: `docker compose up -d db` (si no tienes PostgreSQL ya preparado).
3. Terminal: `mvn spring-boot:run`.
4. En el navegador: `http://localhost:8080/api/health`.
   Resultado: `{ "status": "UP", "application": "parkflow-backend-aula" }`.
5. En navegador: `http://localhost:8080/api/clientes`.
   Resultado: JSON con 4 clientes iniciales.
6. En el EMULADOR ANDROID se usa `http://10.0.2.2:8080/api`, no `localhost`.

## Endpoints públicos durante Guías 08-10
- `GET /api/health` -> 200
- `GET /api/clientes` -> 200 JSON array
- `GET /api/clientes/{id}` -> 200/404
- `POST /api/clientes` -> 201 JSON (nombre,correo,activo)
- `PUT /api/clientes/{id}` -> 200/409, requiere version
- `DELETE /api/clientes/{id}` -> 204/404/409 por vehículos hijos
- `GET /api/vehiculos?clienteId=1` -> 200 JSON array
- `GET /api/vehiculos/{id}` -> 200/404
- `POST /api/vehiculos` -> 201, requiere clienteId/placa/marca/modelo
- `PUT /api/vehiculos/{id}` -> 200/409, requiere version
- `DELETE /api/vehiculos/{id}` -> 204
- `POST /api/vehiculos/{id}/foto` -> multipart (campo foto, JPEG/PNG, <= 4MB)
- `POST /api/auth/login` -> accessToken JWT

## Seguridad en Guía 11
Se inicia de forma didáctica con API pública (`PARKFLOW_AUTH_REQUIRED=false`).
Para practicar JWT: detener el backend y ejecutar desde PowerShell:
```
$env:PARKFLOW_AUTH_REQUIRED="true"
$env:PARKFLOW_DEMO_USER="profesor"
$env:PARKFLOW_DEMO_PASSWORD="Clave123!"
$env:PARKFLOW_JWT_SECRET="un-secreto-unico-para-clase-mas-de-32-bytes"
mvn spring-boot:run
```
Login de DEMOSTRACIÓN: profesor / Clave123! (NO usar en producción).
Con autenticación activada, sin token GET /api/clientes devuelve HTTP 401.
En uso empresarial, reemplazar usuario de demo por IAM/usuarios reales, HTTPS,
credenciales parametrizadas, rotación de secretos y control por propietario/rol.

## Validación, consistencia y concurrencia
- El backend siempre valida reglas, aunque el móvil valide primero.
- Placa y correo únicos: duplicado => HTTP 409.
- Cliente con vehículos no puede eliminarse => HTTP 409.
- Cliente inexistente/vehículo inexistente => HTTP 404.
- PUT requiere versión actual (@Version); si es vieja => HTTP 409.
- Los IDs provienen de la BD; nunca supongas que serán 1,2,3 en una BD existente.

## Límites de laboratorio
- `ddl-auto: update` es solamente para una BD descartable; producción exige Flyway.
- Contraseñas de demo y secreto default NUNCA deben quedar en un servicio expuesto.
- Una sola cuenta de ejemplo es suficiente para clase, NO autoriza acceso multiusuario.
- Fotos quedan en disco `archivos-dev` con un UUID; faltan CDN, antivirus y políticas de retención.
- No hay refresh token, rate limiting, verificación de contenido avanzada ni paginación.
- Estos límites están marcados para no confundir un ejemplo didáctico con un producto listo.

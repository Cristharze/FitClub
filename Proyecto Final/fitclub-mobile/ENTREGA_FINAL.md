# FitClub movil - Entrega

## Datos
- Nombre del estudiante:
- Proyecto y relacion 1:N: FitClub, Socio -> Membresia
- Repositorio y commit de entrega:
- Versiones: Expo SDK 58, React Native 0.88, Node:
- APK de prueba (enlace de la compilacion): https://expo.dev/accounts/mushito007/projects/fitclub-mobile/builds/b2e7c1e5-27fa-4766-a4c6-5df5285467e5
- Backend: Spring Boot local en el puerto 8080 con PostgreSQL

## Evidencias
- [ ] Pantallas locales de socios y membresias
- [ ] CRUD real de socios y membresias, con cambio de socio
- [ ] Correo repetido y eliminacion de un socio con membresias (409)
- [ ] GET correcto y un error 400, 401, 404 o 409
- [ ] Login y logout con el token en SecureStore
- [ ] Copia sin conexion y sincronizacion manual
- [ ] `npm test` y `npm run typecheck` aprobados
- [ ] Permiso de camara, seleccion y subida de foto
- [ ] APK instalado y abierto sin Metro

## Defensa individual
Explicar: pantalla -> servicio -> API -> caso de uso -> JPA -> PostgreSQL;
por que el movil nunca se conecta directo a la base de datos;
que vive en memoria, en SQLite y en el servidor;
y como el servidor decide, segun el token y el rol, quien puede modificar.

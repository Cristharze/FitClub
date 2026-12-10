-- ============================================================
-- FitClub - Preparacion de la BD (segun Guia DataGrip + PostgreSQL)
-- Ejecutar conectado como postgres a la base postgres (postgres@localhost)
-- Datos tomados de application.properties del backend:
--   base = newfitclub | usuario = bdfitclub | password = 12345 | schema = fitclub
-- ============================================================

-- 0. Comprobar con que usuario y base estoy conectado (debe decir postgres / postgres)
SELECT current_user AS usuario_actual,
       current_database() AS base_actual,
       version() AS version_postgresql;

-- 1. Crear el usuario administrador del proyecto
CREATE ROLE bdfitclub
WITH
    LOGIN
    PASSWORD '12345'
    SUPERUSER
    CREATEDB
    CREATEROLE
    INHERIT;

-- 2. Verificar el rol (todo debe salir true)
SELECT rolname, rolcanlogin, rolsuper, rolcreatedb, rolcreaterole, rolinherit
FROM pg_roles
WHERE rolname = 'bdfitclub';

-- 3. Crear la base de datos (sentencia independiente, fuera de BEGIN/COMMIT)
CREATE DATABASE newfitclub
    WITH
    OWNER = bdfitclub
    ENCODING = 'UTF8'
    TEMPLATE = template0;

-- 4. Verificar la base y su propietario
SELECT d.datname AS base_datos,
       r.rolname AS propietario
FROM pg_database d
JOIN pg_roles r ON r.oid = d.datdba
WHERE d.datname = 'newfitclub';

-- ------------------------------------------------------------
-- 5. Luego: crear Data Source "FitClub" -> localhost:5432, Database newfitclub,
--    User bdfitclub, Password 12345. El schema "fitclub" y sus tablas los crea
--    Flyway automaticamente al arrancar el backend (spring.flyway.create-schemas=true).
-- ------------------------------------------------------------

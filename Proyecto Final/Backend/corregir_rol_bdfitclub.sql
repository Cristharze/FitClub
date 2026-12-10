-- ============================================================
-- FitClub - Corregir atributos del rol bdfitclub
-- EJECUTAR CONECTADO COMO postgres (data source postgres@localhost),
-- NO como bdfitclub: un rol no puede darse SUPERUSER a si mismo.
-- ============================================================

-- 0. Confirmar que estoy como postgres (debe decir postgres)
SELECT current_user AS usuario_actual, current_database() AS base_actual;

-- 1. Agregar los atributos que faltaban (segun la guia)
ALTER ROLE bdfitclub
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

-- 3. Verificar la base: propietario bdfitclub y encoding UTF8
SELECT d.datname AS base_datos,
       r.rolname AS propietario,
       pg_encoding_to_char(d.encoding) AS encoding
FROM pg_database d
JOIN pg_roles r ON r.oid = d.datdba
WHERE d.datname = 'newfitclub';

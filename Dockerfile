# ============================================================
# FitClub - Backend Spring Boot en un servidor (Render / Koyeb)
# Este archivo va en la RAIZ del repositorio (carpeta FitClub),
# al lado de README.md.
# ============================================================

# ---------- Etapa 1: compilar el backend con Maven ----------
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /app

# Se copian solo los archivos del backend (la ruta tiene espacios,
# por eso va entre comillas y corchetes).
COPY ["Proyecto Final/Backend/Intellij/PruebaFitclub/pom.xml", "./pom.xml"]
COPY ["Proyecto Final/Backend/Intellij/PruebaFitclub/src", "./src"]

# Se arma el .jar sin correr los tests (los tests usan Testcontainers,
# que no existe dentro del servidor).
RUN mvn -B -q package -Dmaven.test.skip=true

# ---------- Etapa 2: imagen final, solo con Java para ejecutar ----------
FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=build /app/target/*.jar app.jar

# Ajustes de memoria para planes gratis (512 MB de RAM).
ENV JAVA_OPTS="-XX:MaxRAMPercentage=70 -XX:+UseSerialGC -Xss512k -XX:TieredStopAtLevel=1"

EXPOSE 8080

# El servidor elige el puerto con la variable PORT; si no existe, usa 8080.
CMD ["sh", "-c", "java $JAVA_OPTS -Dserver.port=${PORT:-8080} -jar app.jar"]

# Stage 1: Compilar la aplicación
FROM gradle:8.5-jdk17 AS build
WORKDIR /app
COPY . .
RUN ./gradlew build -x test --no-daemon

# Stage 2: Ejecutar el Jar en un contenedor ligero y oficial
FROM eclipse-temurin:17-jre
WORKDIR /app
COPY --from=build /app/build/libs/premium-0.0.1-SNAPSHOT.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]

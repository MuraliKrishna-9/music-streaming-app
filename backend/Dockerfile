# Stage 1: Build the Spring Boot app with Maven
FROM maven:3.9.4-eclipse-temurin-17 AS build
WORKDIR /app

# Copy all project files (pom + src)
COPY . .

# Build Spring Boot JAR (skip tests to make build faster)
RUN mvn -B -DskipTests clean package

# Stage 2: Run the JAR with a lightweight JRE
FROM eclipse-temurin:17-jre
WORKDIR /app
COPY --from=build /app/target/music-backend-0.0.1-SNAPSHOT.jar app.jar
EXPOSE 8080
CMD ["java", "-jar", "/app/app.jar"]

# Stage 1: Build the Spring Boot app (WAR)
FROM maven:3.9.4-eclipse-temurin-17 AS build
WORKDIR /app

# Copy all project files (pom + src)
COPY . .

# Build Spring Boot WAR (skip tests to make build faster)
RUN mvn -B -DskipTests clean package

# Stage 2: Deploy WAR to Tomcat
FROM tomcat:10.1-jdk17-temurin

# Remove default ROOT app and deploy our WAR as ROOT.war
RUN rm -rf /usr/local/tomcat/webapps/*
COPY --from=build /app/target/music-backend-0.0.1-SNAPSHOT.war /usr/local/tomcat/webapps/ROOT.war

EXPOSE 8080
CMD ["catalina.sh", "run"]

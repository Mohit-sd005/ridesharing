# File Location: E:\STUDY\RideSharingUsingMysqlDB\rideShare\Dockerfile
# Backend Dockerfile for Spring Boot

# Stage 1: Build with Maven and Java 17
FROM maven:3.9.6-eclipse-temurin-17 AS build

WORKDIR /app
COPY . .
RUN mvn clean package -DskipTests

# Stage 2: Run with embedded Tomcat (JAR packaging)
FROM eclipse-temurin:17-jdk-alpine

WORKDIR /app

# Copy the built JAR file
COPY --from=build /app/target/ride-sharing-*.jar app.jar

# Expose port 9080 (as per your application.properties)
EXPOSE 9080

# Run the Spring Boot application
CMD ["java", "-jar", "app.jar"]
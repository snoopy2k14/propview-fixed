# Build stage
FROM maven:3.9.6-eclipse-temurin-21 AS build
WORKDIR /app

# Fix SSL/certificate issues in Docker build environments
RUN apt-get update -qq && \
    apt-get install -y --no-install-recommends ca-certificates && \
    update-ca-certificates

COPY pom.xml .
COPY src ./src

# Build with explicit TLS protocols (avoids corporate firewall PKIX errors)
RUN mvn clean package -DskipTests -B -Dhttps.protocols=TLSv1.2,TLSv1.3

# Run stage
FROM eclipse-temurin:21-jre-jammy
WORKDIR /app
COPY --from=build /app/target/propview-api-1.0.0.jar app.jar
EXPOSE 8080

# Kubernetes-friendly: fast startup, proper signals
ENTRYPOINT ["java", \
  "-Djava.security.egd=file:/dev/./urandom", \
  "-Dhttps.protocols=TLSv1.2,TLSv1.3", \
  "-XX:+UseContainerSupport", \
  "-XX:MaxRAMPercentage=75", \
  "-jar", "app.jar"]

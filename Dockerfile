
# Stage 1: Build the Spring Boot application
FROM maven:3.9-eclipse-temurin-21 AS builder

WORKDIR /app

COPY pom.xml .
COPY settings.xml /root/.m2/settings.xml
COPY src ./src

RUN mvn clean package -DskipTests

# Stage 2: Prepare the application runtime
FROM eclipse-temurin:21-jre-jammy

RUN apt-get update && \
    apt-get install -y --no-install-recommends tesseract-ocr tesseract-ocr-eng && \
    find /usr/share -name eng.traineddata && \
    rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY --from=builder /app/target/ai-medical-assistant-0.0.1-SNAPSHOT.jar app.jar

ENV TESSDATA_PREFIX=/usr/share/tesseract-ocr/5/tessdata/

EXPOSE 8080

ENTRYPOINT ["java", "-jar", "app.jar"]

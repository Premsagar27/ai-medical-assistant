
package com.medical.ai.ai;

import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;
import org.springframework.web.multipart.MultipartFile;
import java.util.Base64;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.List;
import java.util.Map;

@Service
public class GroqService {

    @Value("${groq.api.url}")
    private String apiUrl;

    @Value("${groq.api.key}")
    private String apiKey;

    @Value("${groq.api.model}")
    private String model;

    @Value("${groq.api.vision-model}")
    private String visionModel;

    private final RestTemplate restTemplate = new RestTemplate();

    private final ObjectMapper objectMapper = new ObjectMapper();

    // here message means prompt
    public String generateResponse(String message) throws Exception {

        // 1. Create HTTP headers
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.setBearerAuth(apiKey);   // This adds your API key to the Authorization header using Bearer authentication.

        // 2. Prepare the request body
        Map<String, Object> requestBody = Map.of(
                "model", model,
                "messages", List.of(
                        Map.of(
                                "role", "system",
                                "content", "You are a medical information assistant. " +
                                        "Provide general health information, do not diagnose patients, " +
                                        "and recommend professional medical care when appropriate. " +
                                        "For emergencies, advise the user to contact local emergency services."
                        ),
                        Map.of(
                                "role", "user",
                                "content", message
                        )
                )
        );

        // 3. Create the HTTP request
        HttpEntity<Map<String, Object>> request = new HttpEntity<>(requestBody, headers);

        // 4. Send the request to Groq API
        ResponseEntity<String> response = restTemplate.postForEntity(apiUrl, request, String.class);

        // 5. Read the JSON response
        JsonNode root = objectMapper.readTree(response.getBody());

        // 6. Extract the AI-generated response
        return root.path("choices")
                .path(0)
                .path("message")
                .path("content")
                .asText();
    }

    public String analyzeMedicalDocumentImage(MultipartFile file) throws Exception {

        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException("Please upload an image");
        }

        String contentType = file.getContentType();

        if (contentType == null || !(contentType.equals("image/jpeg") || contentType.equals("image/png"))) {
            throw new IllegalArgumentException("Only JPG and PNG images are supported");
        }

        // Convert uploaded image into Base64
        String base64Image = Base64.getEncoder()
                .encodeToString(file.getBytes());

        String imageUrl = "data:" + contentType + ";base64," + base64Image;

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.setBearerAuth(apiKey);

        Map<String, Object> imageContent = Map.of(
                "type", "image_url",
                "image_url", Map.of("url", imageUrl)
        );

        Map<String, Object> textContent = Map.of(
                "type", "text",
                "text", "Read this medical document carefully. Extract the visible medical information and explain medical terms such as HbA1c, WBC and haemoglobin in simple language. Do not diagnose the patient or prescribe medicines. Mention if any text is unclear."
        );

        Map<String, Object> requestBody = Map.of(
                "model", visionModel,
                "messages", List.of(
                        Map.of(
                                "role", "user",
                                "content", List.of(textContent, imageContent)
                        )
                )
        );

        HttpEntity<Map<String, Object>> request = new HttpEntity<>(requestBody, headers);

        ResponseEntity<String> response = restTemplate.postForEntity(apiUrl, request, String.class);

        JsonNode root = objectMapper.readTree(response.getBody());

        return root.path("choices")
                .path(0)
                .path("message")
                .path("content")
                .asText();
    }

    public String sendVisionPrompt(String systemPrompt, String userPrompt, byte[] imageBytes,
                                   String mimeType) throws Exception {

        // Convert image bytes into Base64
        String base64Image = Base64.getEncoder()
                .encodeToString(imageBytes);

        String imageUrl = "data:" + mimeType + ";base64," + base64Image;

        // Prepare headers
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.setBearerAuth(apiKey);

        // Prepare image content
        Map<String, Object> imageContent = Map.of(
                "type", "image_url",
                "image_url", Map.of("url", imageUrl)
        );

        // Prepare text content
        Map<String, Object> textContent = Map.of(
                "type", "text",
                "text", userPrompt
        );

        // Prepare Groq request
        Map<String, Object> requestBody = Map.of(
                "model", visionModel,
                "messages", List.of(
                        Map.of(
                                "role", "system",
                                "content", systemPrompt
                        ),
                        Map.of(
                                "role", "user",
                                "content", List.of(textContent, imageContent)
                        )
                )
        );

        HttpEntity<Map<String, Object>> request =
                new HttpEntity<>(requestBody, headers);

        // Send request to Groq Vision
        ResponseEntity<String> response = restTemplate.postForEntity(apiUrl, request, String.class);

        // Extract AI response
        JsonNode root = objectMapper.readTree(response.getBody());

        return root.path("choices")
                .path(0)
                .path("message")
                .path("content")
                .asText();
    }

}

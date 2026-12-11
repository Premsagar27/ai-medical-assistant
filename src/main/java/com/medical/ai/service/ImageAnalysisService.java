
package com.medical.ai.service;

import com.medical.ai.ai.GroqService;
import com.medical.ai.entity.ImageReport;
import com.medical.ai.entity.User;
import com.medical.ai.repository.ImageReportRepository;
import com.medical.ai.repository.UserRepository;
import com.medical.ai.util.FileStorageUtil;

import lombok.RequiredArgsConstructor;

import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

@Service
@RequiredArgsConstructor
public class ImageAnalysisService {

    private final GroqService groqService;
    private final ImageReportRepository imageReportRepository;
    private final UserRepository userRepository;
    private final FileStorageUtil fileStorageUtil;

    private static final String SYSTEM_PROMPT = """
            You are a medical AI assistant specializing in visual symptom analysis.

            When analyzing medical images:

            1. Describe what you observe in the image.
            2. List possible conditions based on visible symptoms,
               without claiming a diagnosis.
            3. Assess the apparent severity as Mild, Moderate or Severe,
               when possible.
            4. Recommend appropriate actions.
            5. Advise consulting a qualified medical professional.

            IMPORTANT:
            This is NOT a medical diagnosis.
            Do not prescribe medicines.
            Mention limitations if the image is unclear.
            For potentially urgent symptoms, recommend prompt medical care.

            Structure your response:

            🔍 Visual Observations:
            🏥 Possible Conditions:
            ⚡ Severity Assessment:
            🛡️ Recommended Actions:
            ⚠️ Disclaimer:
            """;

    public String analyzeImage(String email, MultipartFile file, String imageType) throws Exception {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new UsernameNotFoundException("User not found"));

        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException("Please upload an image");
        }

        if (imageType == null ||
                !imageType.matches("(?i)SKIN|EYE|TONGUE|OTHER")) {
            throw new IllegalArgumentException("Invalid image type");
        }

        String contentType = file.getContentType();

        if (contentType == null ||
                !(contentType.equals("image/jpeg") ||
                        contentType.equals("image/png") ||
                        contentType.equals("image/webp"))) {
            throw new IllegalArgumentException(
                    "Only JPG, PNG and WEBP images are supported"
            );
        }

        // Save uploaded image
        String savedPath = fileStorageUtil.saveFile(file);

        // Prepare user prompt
        String userPrompt = "Please analyze this medical image. " +
                "Image type: " + imageType +
                ". Describe visible observations and possible conditions. " +
                "Do not provide a definitive diagnosis.";

        // Get AI analysis
        String aiAnalysis = groqService.sendVisionPrompt(SYSTEM_PROMPT, userPrompt, file.getBytes(), contentType);

        // Save image report
        imageReportRepository.save(ImageReport.builder()
                        .user(user)
                        .imagePath(savedPath)
                        .imageType(imageType.toUpperCase())
                        .aiAnalysis(aiAnalysis)
                        .build()
        );

        return aiAnalysis;
    }
}


package com.medical.ai.service;

import com.medical.ai.entity.SymptomAnalysis;
import com.medical.ai.entity.User;
import com.medical.ai.repository.SymptomAnalysisRepository;
import com.medical.ai.repository.UserRepository;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import org.openpdf.text.Document;
import org.openpdf.text.Paragraph;
import org.openpdf.text.Element;
import org.openpdf.text.pdf.PdfWriter;

import java.io.ByteArrayOutputStream;
import java.time.format.DateTimeFormatter;

@Service
@RequiredArgsConstructor
public class MedicalReportService {

    private final SymptomAnalysisRepository symptomAnalysisRepository;
    private final UserRepository userRepository;

    public byte[] generateSymptomReport(String email, Long analysisId) throws Exception {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        SymptomAnalysis analysis = symptomAnalysisRepository.findByIdAndUser(analysisId, user)
                        .orElseThrow(() -> new RuntimeException("Symptom analysis not found"));

        ByteArrayOutputStream outputStream = new ByteArrayOutputStream();

        Document document = new Document();

        PdfWriter.getInstance(document, outputStream);

        document.open();

        Paragraph title = new Paragraph("Medical Symptom Analysis Report");

        title.setAlignment(Element.ALIGN_CENTER);

        document.add(title);

        document.add(new Paragraph(" "));

        document.add(new Paragraph("Patient Name: " + user.getFullName()));

        document.add(new Paragraph("Patient Email: " + user.getEmail()));

        document.add(new Paragraph("Report Date: " +
                analysis.getCreatedAt().format(
                        DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm"))));

        document.add(new Paragraph(" "));

        document.add(new Paragraph("Reported Symptoms:"));

        document.add(new Paragraph(analysis.getSymptoms()));

        document.add(new Paragraph(" "));

        document.add(new Paragraph("AI Analysis:"));

        document.add(new Paragraph(analysis.getAiAnalysis()));

        document.close();

        return outputStream.toByteArray();
    }
}

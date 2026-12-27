
package com.medical.ai.service;

import net.sourceforge.tess4j.ITesseract;
import net.sourceforge.tess4j.Tesseract;
import net.sourceforge.tess4j.TesseractException;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import javax.imageio.ImageIO;
import java.awt.image.BufferedImage;
import java.io.File;
import java.io.IOException;

@Service
public class OCRService {

    @Value("${ocr.tesseract.datapath:/usr/share/tesseract-ocr/5/tessdata}")
    private String tessDataPath;

    public String extractText(MultipartFile file)
            throws IOException, TesseractException {

        // Validate uploaded file
        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException(
                    "Please upload an image");
        }

        // Validate image format
        String contentType = file.getContentType();

        if (contentType == null ||
                !(contentType.equals("image/jpeg") ||
                        contentType.equals("image/png"))) {

            throw new IllegalArgumentException(
                    "Only JPG and PNG images are supported");
        }

        // Read uploaded image
        BufferedImage image = ImageIO.read(file.getInputStream());

        if (image == null) {
            throw new IllegalArgumentException(
                    "Invalid image file");
        }

        // Verify Tesseract language data exists
        File languageData = new File(
                tessDataPath,
                "eng.traineddata"
        );

        if (!languageData.isFile()) {
            throw new IllegalStateException(
                    "Tesseract English language data not found at: "
                            + languageData.getAbsolutePath()
            );
        }

        // Create Tesseract instance
        ITesseract tesseract = new Tesseract();

        // Configure Tesseract
        tesseract.setDatapath(tessDataPath);
        tesseract.setLanguage("eng");

        // Extract text from image
        return tesseract.doOCR(image);
    }
}

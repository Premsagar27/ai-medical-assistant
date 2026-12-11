package com.medical.ai.repository;

import com.medical.ai.entity.MedicalDocumentAnalysis;
import com.medical.ai.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface MedicalDocumentAnalysisRepository
        extends JpaRepository<MedicalDocumentAnalysis, Long> {

    List<MedicalDocumentAnalysis> findByUserOrderByCreatedAtDesc(User user);
    Optional<MedicalDocumentAnalysis> findByIdAndUser(Long id, User user);
}
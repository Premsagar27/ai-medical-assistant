package com.medical.ai.repository;

import com.medical.ai.entity.SymptomAnalysis;
import com.medical.ai.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface SymptomAnalysisRepository extends JpaRepository<SymptomAnalysis, Long> {
    List<SymptomAnalysis> findByUserOrderByCreatedAtDesc(User user);
    Optional<SymptomAnalysis> findByIdAndUser(Long Id, User user);
}
package com.medical.ai.repository;

import com.medical.ai.entity.MedicineInformation;
import com.medical.ai.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MedicineInformationRepository extends JpaRepository<MedicineInformation, Long> {

    List<MedicineInformation> findByUserOrderByCreatedAtDesc(User user);
}
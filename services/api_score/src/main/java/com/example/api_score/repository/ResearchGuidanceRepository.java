package com.example.api_score.repository;

import com.example.api_score.model.ResearchGuidance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ResearchGuidanceRepository extends JpaRepository<ResearchGuidance, Long> {
}

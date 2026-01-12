package com.example.api_score.repository;

import com.example.api_score.model.AssessmentForm;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AssessmentFormRepository extends JpaRepository<AssessmentForm, Long> {
}

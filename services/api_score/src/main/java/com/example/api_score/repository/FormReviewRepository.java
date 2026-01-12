package com.example.api_score.repository;

import com.example.api_score.model.FormReview;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface FormReviewRepository extends JpaRepository<FormReview, Long> {
}

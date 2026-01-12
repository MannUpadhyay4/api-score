package com.example.api_score.repository;

import com.example.api_score.model.ApiScoreSummary;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ApiScoreSummaryRepository extends JpaRepository<ApiScoreSummary, Long> {
}

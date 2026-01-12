package com.example.api_score.repository;

import com.example.api_score.model.CourseTaught;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CourseTaughtRepository extends JpaRepository<CourseTaught, Long> {
}

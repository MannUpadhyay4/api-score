package com.example.api_score.scoring;

import com.example.api_score.model.AssessmentForm;

public interface ScoreCalculator {
    void calculateScore(AssessmentForm form);
}

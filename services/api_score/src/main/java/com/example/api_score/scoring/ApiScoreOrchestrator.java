package com.example.api_score.scoring;

import com.example.api_score.model.AssessmentForm;
import com.example.api_score.repository.AssessmentFormRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ApiScoreOrchestrator {

    private final AssessmentFormRepository assessmentFormRepository;
    private final List<ScoreCalculator> scoreCalculators;

    public ApiScoreOrchestrator(AssessmentFormRepository assessmentFormRepository, List<ScoreCalculator> scoreCalculators) {
        this.assessmentFormRepository = assessmentFormRepository;
        this.scoreCalculators = scoreCalculators;
    }

    public void calculateApiScore(Long formId) {
        AssessmentForm form = assessmentFormRepository.findById(formId)
                .orElseThrow(() -> new IllegalStateException("Assessment form not found with id: " + formId));

        for (ScoreCalculator calculator : scoreCalculators) {
            calculator.calculateScore(form);
        }

        assessmentFormRepository.save(form);
    }
}

package com.example.api_score.service;

import com.example.api_score.exception.ResourceNotFoundException;
import com.example.api_score.model.ApiScoreSummary;
import com.example.api_score.repository.ApiScoreSummaryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ApiScoreSummaryService {

    private final ApiScoreSummaryRepository apiScoreSummaryRepository;

    @Autowired
    public ApiScoreSummaryService(ApiScoreSummaryRepository apiScoreSummaryRepository) {
        this.apiScoreSummaryRepository = apiScoreSummaryRepository;
    }

    public List<ApiScoreSummary> getAllApiScoreSummaries() {
        return apiScoreSummaryRepository.findAll();
    }

    public ApiScoreSummary getApiScoreSummaryById(Long id) {
        return apiScoreSummaryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("ApiScoreSummary not found with id: " + id));
    }

    public ApiScoreSummary createApiScoreSummary(ApiScoreSummary apiScoreSummary) {
        return apiScoreSummaryRepository.save(apiScoreSummary);
    }

    public ApiScoreSummary updateApiScoreSummary(Long id, ApiScoreSummary summaryDetails) {
        ApiScoreSummary summary = apiScoreSummaryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("ApiScoreSummary not found with id: " + id));

        summary.setAssessmentForm(summaryDetails.getAssessmentForm());
        summary.setCategory(summaryDetails.getCategory());
        summary.setSelfAssessedScore(summaryDetails.getSelfAssessedScore());
        summary.setHodVerifiedScore(summaryDetails.getHodVerifiedScore());
        summary.setMaxAllowedScore(summaryDetails.getMaxAllowedScore());
        return apiScoreSummaryRepository.save(summary);
    }

    public void deleteApiScoreSummary(Long id) {
        if (!apiScoreSummaryRepository.existsById(id)) {
            throw new ResourceNotFoundException("ApiScoreSummary not found with id: " + id);
        }
        apiScoreSummaryRepository.deleteById(id);
    }
}

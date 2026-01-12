package com.example.api_score.service;

import com.example.api_score.exception.ResourceNotFoundException;
import com.example.api_score.model.ResearchGuidance;
import com.example.api_score.repository.ResearchGuidanceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ResearchGuidanceService {

    private final ResearchGuidanceRepository researchGuidanceRepository;

    @Autowired
    public ResearchGuidanceService(ResearchGuidanceRepository researchGuidanceRepository) {
        this.researchGuidanceRepository = researchGuidanceRepository;
    }

    public List<ResearchGuidance> getAllResearchGuidances() {
        return researchGuidanceRepository.findAll();
    }

    public ResearchGuidance getResearchGuidanceById(Long id) {
        return researchGuidanceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("ResearchGuidance not found with id: " + id));
    }

    public ResearchGuidance createResearchGuidance(ResearchGuidance researchGuidance) {
        return researchGuidanceRepository.save(researchGuidance);
    }

    public ResearchGuidance updateResearchGuidance(Long id, ResearchGuidance guidanceDetails) {
        ResearchGuidance guidance = researchGuidanceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("ResearchGuidance not found with id: " + id));

        guidance.setAssessmentForm(guidanceDetails.getAssessmentForm());
        guidance.setStudentName(guidanceDetails.getStudentName());
        guidance.setEnrollmentNo(guidanceDetails.getEnrollmentNo());
        guidance.setThesisTitle(guidanceDetails.getThesisTitle());
        guidance.setSupervisors(guidanceDetails.getSupervisors());
        guidance.setLevel(guidanceDetails.getLevel());
        guidance.setStatus(guidanceDetails.getStatus());
        guidance.setSelfApiScore(guidanceDetails.getSelfApiScore());
        guidance.setHodApiScore(guidanceDetails.getHodApiScore());
        return researchGuidanceRepository.save(guidance);
    }

    public void deleteResearchGuidance(Long id) {
        if (!researchGuidanceRepository.existsById(id)) {
            throw new ResourceNotFoundException("ResearchGuidance not found with id: " + id);
        }
        researchGuidanceRepository.deleteById(id);
    }
}

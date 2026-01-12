package com.example.api_score.service;

import com.example.api_score.exception.ResourceNotFoundException;
import com.example.api_score.model.ResearchPaper;
import com.example.api_score.repository.ResearchPaperRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ResearchPaperService {

    private final ResearchPaperRepository researchPaperRepository;

    @Autowired
    public ResearchPaperService(ResearchPaperRepository researchPaperRepository) {
        this.researchPaperRepository = researchPaperRepository;
    }

    public List<ResearchPaper> getAllResearchPapers() {
        return researchPaperRepository.findAll();
    }

    public ResearchPaper getResearchPaperById(Long id) {
        return researchPaperRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("ResearchPaper not found with id: " + id));
    }

    public ResearchPaper createResearchPaper(ResearchPaper researchPaper) {
        return researchPaperRepository.save(researchPaper);
    }

    public ResearchPaper updateResearchPaper(Long id, ResearchPaper paperDetails) {
        ResearchPaper paper = researchPaperRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("ResearchPaper not found with id: " + id));

        paper.setAssessmentForm(paperDetails.getAssessmentForm());
        paper.setAuthors(paperDetails.getAuthors());
        paper.setTitle(paperDetails.getTitle());
        paper.setPublicationReference(paperDetails.getPublicationReference());
        paper.setPublicationType(paperDetails.getPublicationType());
        paper.setImpactFactor(paperDetails.getImpactFactor());
        paper.setIndexed(paperDetails.getIndexed());
        paper.setSelfApiScore(paperDetails.getSelfApiScore());
        paper.setHodApiScore(paperDetails.getHodApiScore());
        paper.setHodRemarks(paperDetails.getHodRemarks());
        return researchPaperRepository.save(paper);
    }

    public void deleteResearchPaper(Long id) {
        if (!researchPaperRepository.existsById(id)) {
            throw new ResourceNotFoundException("ResearchPaper not found with id: " + id);
        }
        researchPaperRepository.deleteById(id);
    }
}

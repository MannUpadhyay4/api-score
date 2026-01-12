package com.example.api_score.service;

import com.example.api_score.exception.ResourceNotFoundException;
import com.example.api_score.model.ResearchProject;
import com.example.api_score.repository.ResearchProjectRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ResearchProjectService {

    private final ResearchProjectRepository researchProjectRepository;

    @Autowired
    public ResearchProjectService(ResearchProjectRepository researchProjectRepository) {
        this.researchProjectRepository = researchProjectRepository;
    }

    public List<ResearchProject> getAllResearchProjects() {
        return researchProjectRepository.findAll();
    }

    public ResearchProject getResearchProjectById(Long id) {
        return researchProjectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("ResearchProject not found with id: " + id));
    }

    public ResearchProject createResearchProject(ResearchProject researchProject) {
        return researchProjectRepository.save(researchProject);
    }

    public ResearchProject updateResearchProject(Long id, ResearchProject projectDetails) {
        ResearchProject project = researchProjectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("ResearchProject not found with id: " + id));

        project.setAssessmentForm(projectDetails.getAssessmentForm());
        project.setTitle(projectDetails.getTitle());
        project.setSponsoringAgency(projectDetails.getSponsoringAgency());
        project.setDuration(projectDetails.getDuration());
        project.setSanctionDate(projectDetails.getSanctionDate());
        project.setStatus(projectDetails.getStatus());
        project.setAmountSanctioned(projectDetails.getAmountSanctioned());
        project.setProjectType(projectDetails.getProjectType());
        project.setSelfApiScore(projectDetails.getSelfApiScore());
        project.setHodApiScore(projectDetails.getHodApiScore());
        return researchProjectRepository.save(project);
    }

    public void deleteResearchProject(Long id) {
        if (!researchProjectRepository.existsById(id)) {
            throw new ResourceNotFoundException("ResearchProject not found with id: " + id);
        }
        researchProjectRepository.deleteById(id);
    }
}

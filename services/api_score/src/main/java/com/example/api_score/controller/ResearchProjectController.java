package com.example.api_score.controller;

import com.example.api_score.model.ResearchProject;
import com.example.api_score.service.ResearchProjectService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/research-projects")
public class ResearchProjectController {

    @Autowired
    private ResearchProjectService researchProjectService;

    @GetMapping
    public List<ResearchProject> getAllResearchProjects() {
        return researchProjectService.getAllResearchProjects();
    }

    @GetMapping("/{id}")
    public ResearchProject getResearchProjectById(@PathVariable Long id) {
        return researchProjectService.getResearchProjectById(id);
    }

    @PostMapping
    public ResearchProject createResearchProject(@RequestBody ResearchProject researchProject) {
        return researchProjectService.createResearchProject(researchProject);
    }

    @PutMapping("/{id}")
    public ResearchProject updateResearchProject(@PathVariable Long id, @RequestBody ResearchProject projectDetails) {
        return researchProjectService.updateResearchProject(id, projectDetails);
    }

    @DeleteMapping("/{id}")
    public void deleteResearchProject(@PathVariable Long id) {
        researchProjectService.deleteResearchProject(id);
    }
}

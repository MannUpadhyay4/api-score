package com.example.api_score.controller;

import com.example.api_score.model.ResearchGuidance;
import com.example.api_score.service.ResearchGuidanceService;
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
@RequestMapping("/research-guidances")
public class ResearchGuidanceController {

    @Autowired
    private ResearchGuidanceService researchGuidanceService;

    @GetMapping
    public List<ResearchGuidance> getAllResearchGuidances() {
        return researchGuidanceService.getAllResearchGuidances();
    }

    @GetMapping("/{id}")
    public ResearchGuidance getResearchGuidanceById(@PathVariable Long id) {
        return researchGuidanceService.getResearchGuidanceById(id);
    }

    @PostMapping
    public ResearchGuidance createResearchGuidance(@RequestBody ResearchGuidance researchGuidance) {
        return researchGuidanceService.createResearchGuidance(researchGuidance);
    }

    @PutMapping("/{id}")
    public ResearchGuidance updateResearchGuidance(@PathVariable Long id, @RequestBody ResearchGuidance guidanceDetails) {
        return researchGuidanceService.updateResearchGuidance(id, guidanceDetails);
    }

    @DeleteMapping("/{id}")
    public void deleteResearchGuidance(@PathVariable Long id) {
        researchGuidanceService.deleteResearchGuidance(id);
    }
}

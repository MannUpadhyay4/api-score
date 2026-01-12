package com.example.api_score.controller;

import com.example.api_score.model.ResearchPaper;
import com.example.api_score.service.ResearchPaperService;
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
@RequestMapping("/research-papers")
public class ResearchPaperController {

    @Autowired
    private ResearchPaperService researchPaperService;

    @GetMapping
    public List<ResearchPaper> getAllResearchPapers() {
        return researchPaperService.getAllResearchPapers();
    }

    @GetMapping("/{id}")
    public ResearchPaper getResearchPaperById(@PathVariable Long id) {
        return researchPaperService.getResearchPaperById(id);
    }

    @PostMapping
    public ResearchPaper createResearchPaper(@RequestBody ResearchPaper researchPaper) {
        return researchPaperService.createResearchPaper(researchPaper);
    }

    @PutMapping("/{id}")
    public ResearchPaper updateResearchPaper(@PathVariable Long id, @RequestBody ResearchPaper paperDetails) {
        return researchPaperService.updateResearchPaper(id, paperDetails);
    }

    @DeleteMapping("/{id}")
    public void deleteResearchPaper(@PathVariable Long id) {
        researchPaperService.deleteResearchPaper(id);
    }
}

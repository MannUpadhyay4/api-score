package com.example.api_score.controller;

import com.example.api_score.model.ApiScoreSummary;
import com.example.api_score.service.ApiScoreSummaryService;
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
@RequestMapping("/api-score-summaries")
public class ApiScoreSummaryController {

    private final ApiScoreSummaryService apiScoreSummaryService;

    @Autowired
    public ApiScoreSummaryController(ApiScoreSummaryService apiScoreSummaryService) {
        this.apiScoreSummaryService = apiScoreSummaryService;
    }

    @GetMapping
    public List<ApiScoreSummary> getAllApiScoreSummaries() {
        return apiScoreSummaryService.getAllApiScoreSummaries();
    }

    @GetMapping("/{id}")
    public ApiScoreSummary getApiScoreSummaryById(@PathVariable Long id) {
        return apiScoreSummaryService.getApiScoreSummaryById(id);
    }

    @PostMapping
    public ApiScoreSummary createApiScoreSummary(@RequestBody ApiScoreSummary apiScoreSummary) {
        return apiScoreSummaryService.createApiScoreSummary(apiScoreSummary);
    }

    @PutMapping("/{id}")
    public ApiScoreSummary updateApiScoreSummary(@PathVariable Long id, @RequestBody ApiScoreSummary summaryDetails) {
        return apiScoreSummaryService.updateApiScoreSummary(id, summaryDetails);
    }

    @DeleteMapping("/{id}")
    public void deleteApiScoreSummary(@PathVariable Long id) {
        apiScoreSummaryService.deleteApiScoreSummary(id);
    }
}

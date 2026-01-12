package com.example.api_score.controller;

import com.example.api_score.model.FormReview;
import com.example.api_score.service.FormReviewService;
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
@RequestMapping("/form-reviews")
public class FormReviewController {

    private final FormReviewService formReviewService;

    @Autowired
    public FormReviewController(FormReviewService formReviewService) {
        this.formReviewService = formReviewService;
    }

    @GetMapping
    public List<FormReview> getAllFormReviews() {
        return formReviewService.getAllFormReviews();
    }

    @GetMapping("/{id}")
    public FormReview getFormReviewById(@PathVariable Long id) {
        return formReviewService.getFormReviewById(id);
    }

    @PostMapping
    public FormReview createFormReview(@RequestBody FormReview formReview) {
        return formReviewService.createFormReview(formReview);
    }

    @PutMapping("/{id}")
    public FormReview updateFormReview(@PathVariable Long id, @RequestBody FormReview reviewDetails) {
        return formReviewService.updateFormReview(id, reviewDetails);
    }

    @DeleteMapping("/{id}")
    public void deleteFormReview(@PathVariable Long id) {
        formReviewService.deleteFormReview(id);
    }
}

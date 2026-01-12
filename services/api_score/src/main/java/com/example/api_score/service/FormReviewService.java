package com.example.api_score.service;

import com.example.api_score.exception.ResourceNotFoundException;
import com.example.api_score.model.FormReview;
import com.example.api_score.repository.FormReviewRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FormReviewService {

    private final FormReviewRepository formReviewRepository;

    @Autowired
    public FormReviewService(FormReviewRepository formReviewRepository) {
        this.formReviewRepository = formReviewRepository;
    }

    public List<FormReview> getAllFormReviews() {
        return formReviewRepository.findAll();
    }

    public FormReview getFormReviewById(Long id) {
        return formReviewRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("FormReview not found with id: " + id));
    }

    public FormReview createFormReview(FormReview formReview) {
        return formReviewRepository.save(formReview);
    }

    public FormReview updateFormReview(Long id, FormReview reviewDetails) {
        FormReview review = formReviewRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("FormReview not found with id: " + id));

        review.setAssessmentForm(reviewDetails.getAssessmentForm());
        review.setReviewer(reviewDetails.getReviewer());
        review.setReviewerRole(reviewDetails.getReviewerRole());
        review.setOverallRemarks(reviewDetails.getOverallRemarks());
        review.setVerifiedApiScore(reviewDetails.getVerifiedApiScore());
        review.setReviewedAt(reviewDetails.getReviewedAt());
        return formReviewRepository.save(review);
    }

    public void deleteFormReview(Long id) {
        if (!formReviewRepository.existsById(id)) {
            throw new ResourceNotFoundException("FormReview not found with id: " + id);
        }
        formReviewRepository.deleteById(id);
    }
}

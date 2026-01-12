package com.example.api_score.controller;

import com.example.api_score.model.AssessmentForm;
import com.example.api_score.service.AssessmentFormService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/assessment-forms")
public class AssessmentFormController {

    private final AssessmentFormService assessmentFormService;

    public AssessmentFormController(AssessmentFormService assessmentFormService) {
        this.assessmentFormService = assessmentFormService;
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('FACULTY', 'HOD', 'DEAN', 'VC')")
    public ResponseEntity<List<AssessmentForm>> getAllAssessmentForms(Authentication authentication) {
        // HODs see only their department's forms, Faculty see only their own
        return ResponseEntity.ok(assessmentFormService.getAllForUser(authentication));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('FACULTY', 'HOD', 'DEAN', 'VC')")
    public ResponseEntity<AssessmentForm> getAssessmentFormById(
            @PathVariable Long id,
            Authentication authentication) {
        return ResponseEntity.ok(assessmentFormService.getFormForUser(id, authentication));
    }

    @PostMapping
    @PreAuthorize("hasRole('FACULTY')")
    public ResponseEntity<AssessmentForm> createAssessmentForm(
            @Valid @RequestBody AssessmentForm assessmentForm,
            Authentication authentication) {
        return ResponseEntity.status(HttpStatus.CREATED)
            .body(assessmentFormService.createForm(assessmentForm, authentication));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('FACULTY') and @securityService.isFormOwner(#id, authentication)")
    public ResponseEntity<AssessmentForm> updateAssessmentForm(
            @PathVariable Long id,
            @Valid @RequestBody AssessmentForm formDetails,
            Authentication authentication) {
        return ResponseEntity.ok(assessmentFormService.updateAssessmentForm(id, formDetails));
    }

    @PostMapping("/{id}/submit")
    @PreAuthorize("hasRole('FACULTY') and @securityService.isFormOwner(#id, authentication)")
    public ResponseEntity<AssessmentForm> submitForm(@PathVariable Long id) {
        return ResponseEntity.ok(assessmentFormService.submitForm(id));
    }

    @PostMapping("/{id}/hod-review")
    @PreAuthorize("hasRole('HOD') and @securityService.canReviewForm(#id, authentication)")
    public ResponseEntity<AssessmentForm> hodReview(
            @PathVariable Long id,
            @Valid @RequestBody ReviewRequest review,
            Authentication authentication) {
        return ResponseEntity.ok(assessmentFormService.hodReview(id, review, authentication));
    }

    @PostMapping("/{id}/dean-review")
    @PreAuthorize("hasRole('DEAN') and @securityService.canReviewForm(#id, authentication)")
    public ResponseEntity<AssessmentForm> deanReview(
            @PathVariable Long id,
            @Valid @RequestBody ReviewRequest review,
            Authentication authentication) {
        return ResponseEntity.ok(assessmentFormService.deanReview(id, review, authentication));
    }

    @PostMapping("/{id}/vc-review")
    @PreAuthorize("hasRole('VC') and @securityService.canReviewForm(#id, authentication)")
    public ResponseEntity<AssessmentForm> vcReview(
            @PathVariable Long id,
            @Valid @RequestBody ReviewRequest review,
            Authentication authentication) {
        return ResponseEntity.ok(assessmentFormService.vcReview(id, review, authentication));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('FACULTY') and @securityService.isFormOwner(#id, authentication)")
    public ResponseEntity<Void> deleteAssessmentForm(@PathVariable Long id) {
        assessmentFormService.deleteAssessmentForm(id);
        return ResponseEntity.noContent().build();
    }

    // DTO for reviews
    public static class ReviewRequest {
        @jakarta.validation.constraints.NotNull(message = "Verified score is required")
        private java.math.BigDecimal verifiedScore;
        
        @jakarta.validation.constraints.Size(max = 2000, message = "Remarks too long")
        private String remarks;

        public ReviewRequest() {
        }

        public ReviewRequest(java.math.BigDecimal verifiedScore, String remarks) {
            this.verifiedScore = verifiedScore;
            this.remarks = remarks;
        }

        public java.math.BigDecimal getVerifiedScore() {
            return verifiedScore;
        }

        public void setVerifiedScore(java.math.BigDecimal verifiedScore) {
            this.verifiedScore = verifiedScore;
        }

        public String getRemarks() {
            return remarks;
        }

        public void setRemarks(String remarks) {
            this.remarks = remarks;
        }
    }
}

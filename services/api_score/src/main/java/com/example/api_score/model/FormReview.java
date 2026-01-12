package com.example.api_score.model;

import com.example.api_score.appUser.AppUser;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.util.Date;

@Entity
@Table(name = "form_reviews")
public class FormReview {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "review_id")
    private Long reviewId;

    @ManyToOne
    @JoinColumn(name = "form_id", referencedColumnName = "form_id")
    private AssessmentForm assessmentForm;

    @ManyToOne
    @JoinColumn(name = "reviewer_id", referencedColumnName = "user_id")
    private AppUser reviewer;

    @Column(name = "reviewer_role")
    private String reviewerRole;

    @Column(name = "overall_remarks")
    private String overallRemarks;

    @Column(name = "verified_api_score")
    private BigDecimal verifiedApiScore;

    @Column(name = "reviewed_at")
    @Temporal(TemporalType.TIMESTAMP)
    private Date reviewedAt;

    // Getters and Setters
    public Long getReviewId() {
        return reviewId;
    }

    public void setReviewId(Long reviewId) {
        this.reviewId = reviewId;
    }

    public AssessmentForm getAssessmentForm() {
        return assessmentForm;
    }

    public void setAssessmentForm(AssessmentForm assessmentForm) {
        this.assessmentForm = assessmentForm;
    }

    public AppUser getReviewer() {
        return reviewer;
    }

    public void setReviewer(AppUser reviewer) {
        this.reviewer = reviewer;
    }

    public String getReviewerRole() {
        return reviewerRole;
    }

    public void setReviewerRole(String reviewerRole) {
        this.reviewerRole = reviewerRole;
    }

    public String getOverallRemarks() {
        return overallRemarks;
    }

    public void setOverallRemarks(String overallRemarks) {
        this.overallRemarks = overallRemarks;
    }

    public BigDecimal getVerifiedApiScore() {
        return verifiedApiScore;
    }

    public void setVerifiedApiScore(BigDecimal verifiedApiScore) {
        this.verifiedApiScore = verifiedApiScore;
    }

    public Date getReviewedAt() {
        return reviewedAt;
    }

    public void setReviewedAt(Date reviewedAt) {
        this.reviewedAt = reviewedAt;
    }
}

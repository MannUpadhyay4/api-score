package com.example.api_score.model;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "api_score_summary")
public class ApiScoreSummary {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "summary_id")
    private Long summaryId;

    @ManyToOne
    @JoinColumn(name = "form_id", referencedColumnName = "form_id")
    private AssessmentForm assessmentForm;

    @Column(name = "category")
    private String category;

    @Column(name = "self_assessed_score")
    private BigDecimal selfAssessedScore;

    @Column(name = "hod_verified_score")
    private BigDecimal hodVerifiedScore;

    @Column(name = "max_allowed_score")
    private BigDecimal maxAllowedScore;

    // Getters and Setters
    public Long getSummaryId() {
        return summaryId;
    }

    public void setSummaryId(Long summaryId) {
        this.summaryId = summaryId;
    }

    public AssessmentForm getAssessmentForm() {
        return assessmentForm;
    }

    public void setAssessmentForm(AssessmentForm assessmentForm) {
        this.assessmentForm = assessmentForm;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public BigDecimal getSelfAssessedScore() {
        return selfAssessedScore;
    }

    public void setSelfAssessedScore(BigDecimal selfAssessedScore) {
        this.selfAssessedScore = selfAssessedScore;
    }

    public BigDecimal getHodVerifiedScore() {
        return hodVerifiedScore;
    }

    public void setHodVerifiedScore(BigDecimal hodVerifiedScore) {
        this.hodVerifiedScore = hodVerifiedScore;
    }

    public BigDecimal getMaxAllowedScore() {
        return maxAllowedScore;
    }

    public void setMaxAllowedScore(BigDecimal maxAllowedScore) {
        this.maxAllowedScore = maxAllowedScore;
    }
}

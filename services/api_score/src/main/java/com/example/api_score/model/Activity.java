package com.example.api_score.model;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "activities")
public class Activity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "activity_id")
    private Long activityId;

    @ManyToOne
    @JoinColumn(name = "form_id", referencedColumnName = "form_id")
    private AssessmentForm assessmentForm;

    @Column(name = "category")
    private String category;

    @Column(name = "description")
    private String description;

    @Column(name = "role")
    private String role;

    @Column(name = "self_api_score")
    private BigDecimal selfApiScore;

    @Column(name = "hod_api_score")
    private BigDecimal hodApiScore;

    @Column(name = "hod_remarks")
    private String hodRemarks;

    // Getters and Setters
    public Long getActivityId() {
        return activityId;
    }

    public void setActivityId(Long activityId) {
        this.activityId = activityId;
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

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public BigDecimal getSelfApiScore() {
        return selfApiScore;
    }

    public void setSelfApiScore(BigDecimal selfApiScore) {
        this.selfApiScore = selfApiScore;
    }

    public BigDecimal getHodApiScore() {
        return hodApiScore;
    }

    public void setHodApiScore(BigDecimal hodApiScore) {
        this.hodApiScore = hodApiScore;
    }

    public String getHodRemarks() {
        return hodRemarks;
    }

    public void setHodRemarks(String hodRemarks) {
        this.hodRemarks = hodRemarks;
    }
}

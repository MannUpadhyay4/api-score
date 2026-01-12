package com.example.api_score.model;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.util.Set;
import java.util.HashSet;

@Entity
@Table(name = "research_guidance")
public class ResearchGuidance {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "guidance_id")
    private Long guidanceId;

    @ManyToOne
    @JoinColumn(name = "form_id", referencedColumnName = "form_id")
    private AssessmentForm assessmentForm;

    @Column(name = "student_name")
    private String studentName;

    @Column(name = "enrollment_no")
    private String enrollmentNo;

    @Column(name = "thesis_title")
    private String thesisTitle;

    @OneToMany(mappedBy = "researchGuidance", cascade = CascadeType.ALL, orphanRemoval = true)
    private Set<GuidanceSupervisor> supervisors = new HashSet<>();

    @Column(name = "level")
    private String level;

    @Column(name = "status")
    private String status;

    @Column(name = "self_api_score")
    private BigDecimal selfApiScore;

    @Column(name = "hod_api_score")
    private BigDecimal hodApiScore;

    // Getters and Setters
    public Long getGuidanceId() {
        return guidanceId;
    }

    public void setGuidanceId(Long guidanceId) {
        this.guidanceId = guidanceId;
    }

    public AssessmentForm getAssessmentForm() {
        return assessmentForm;
    }

    public void setAssessmentForm(AssessmentForm assessmentForm) {
        this.assessmentForm = assessmentForm;
    }

    public String getStudentName() {
        return studentName;
    }

    public void setStudentName(String studentName) {
        this.studentName = studentName;
    }

    public String getEnrollmentNo() {
        return enrollmentNo;
    }

    public void setEnrollmentNo(String enrollmentNo) {
        this.enrollmentNo = enrollmentNo;
    }

    public String getThesisTitle() {
        return thesisTitle;
    }

    public void setThesisTitle(String thesisTitle) {
        this.thesisTitle = thesisTitle;
    }

    public Set<GuidanceSupervisor> getSupervisors() {
        return supervisors;
    }

    public void setSupervisors(Set<GuidanceSupervisor> supervisors) {
        this.supervisors = supervisors;
    }

    public String getLevel() {
        return level;
    }

    public void setLevel(String level) {
        this.level = level;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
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
}

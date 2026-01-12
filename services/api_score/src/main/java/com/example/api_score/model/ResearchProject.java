package com.example.api_score.model;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "research_projects")
public class ResearchProject {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "project_id")
    private Long projectId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "form_id", nullable = false)
    private AssessmentForm assessmentForm;

    @Column(name = "title")
    private String title;

    @Column(name = "sponsoring_agency")
    private String sponsoringAgency;

    @Column(name = "duration")
    private String duration;

    @Column(name = "sanction_date")
    private LocalDate sanctionDate;

    @Column(name = "status")
    private String status;

    @Column(name = "amount_sanctioned")
    private BigDecimal amountSanctioned;

    @Column(name = "project_type")
    private String projectType;

    @Column(name = "self_api_score")
    private BigDecimal selfApiScore;

    @Column(name = "hod_api_score")
    private BigDecimal hodApiScore;

    @OneToMany(mappedBy = "researchProject", cascade = CascadeType.ALL, orphanRemoval = true)
    private Set<ProjectInvestigator> investigators = new HashSet<>();

    public Long getProjectId() {
        return projectId;
    }

    public void setProjectId(Long projectId) {
        this.projectId = projectId;
    }

    public AssessmentForm getAssessmentForm() {
        return assessmentForm;
    }

    public void setAssessmentForm(AssessmentForm assessmentForm) {
        this.assessmentForm = assessmentForm;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getSponsoringAgency() {
        return sponsoringAgency;
    }

    public void setSponsoringAgency(String sponsoringAgency) {
        this.sponsoringAgency = sponsoringAgency;
    }

    public String getDuration() {
        return duration;
    }

    public void setDuration(String duration) {
        this.duration = duration;
    }

    public LocalDate getSanctionDate() {
        return sanctionDate;
    }

    public void setSanctionDate(LocalDate sanctionDate) {
        this.sanctionDate = sanctionDate;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public BigDecimal getAmountSanctioned() {
        return amountSanctioned;
    }

    public void setAmountSanctioned(BigDecimal amountSanctioned) {
        this.amountSanctioned = amountSanctioned;
    }

    public String getProjectType() {
        return projectType;
    }

    public void setProjectType(String projectType) {
        this.projectType = projectType;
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

    public Set<ProjectInvestigator> getInvestigators() {
        return investigators;
    }

    public void setInvestigators(Set<ProjectInvestigator> investigators) {
        this.investigators = investigators;
    }
}

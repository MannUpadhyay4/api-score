package com.example.api_score.model;

import com.example.api_score.appUser.AppUser;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.util.Date;

@Entity
@Table(name = "assessment_forms")
public class AssessmentForm {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "form_id")
    private Long formId;

    @ManyToOne
    @JoinColumn(name = "faculty_id", referencedColumnName = "user_id")
    private AppUser faculty;

    @Column(name = "academic_year")
    private String academicYear;

    @Column(name = "status")
    private String status;

    @Column(name = "total_api_score")
    private BigDecimal totalApiScore;

    @Column(name = "faculty_submitted_at")
    @Temporal(TemporalType.TIMESTAMP)
    private Date facultySubmittedAt;

    @Column(name = "hod_reviewed_at")
    @Temporal(TemporalType.TIMESTAMP)
    private Date hodReviewedAt;

    @Column(name = "dean_reviewed_at")
    @Temporal(TemporalType.TIMESTAMP)
    private Date deanReviewedAt;

    @Column(name = "vc_reviewed_at")
    @Temporal(TemporalType.TIMESTAMP)
    private Date vcReviewedAt;

    @Column(name = "created_at", updatable = false)
    @Temporal(TemporalType.TIMESTAMP)
    private Date createdAt;

    @Column(name = "updated_at")
    @Temporal(TemporalType.TIMESTAMP)
    private Date updatedAt;

    // Getters and Setters
    public Long getFormId() {
        return formId;
    }

    public void setFormId(Long formId) {
        this.formId = formId;
    }

    public AppUser getFaculty() {
        return faculty;
    }

    public void setFaculty(AppUser faculty) {
        this.faculty = faculty;
    }


    public String getAcademicYear() {
        return academicYear;
    }

    public void setAcademicYear(String academicYear) {
        this.academicYear = academicYear;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public BigDecimal getTotalApiScore() {
        return totalApiScore;
    }

    public void setTotalApiScore(BigDecimal totalApiScore) {
        this.totalApiScore = totalApiScore;
    }

    public Date getFacultySubmittedAt() {
        return facultySubmittedAt;
    }

    public void setFacultySubmittedAt(Date facultySubmittedAt) {
        this.facultySubmittedAt = facultySubmittedAt;
    }

    public Date getHodReviewedAt() {
        return hodReviewedAt;
    }

    public void setHodReviewedAt(Date hodReviewedAt) {
        this.hodReviewedAt = hodReviewedAt;
    }

    public Date getDeanReviewedAt() {
        return deanReviewedAt;
    }

    public void setDeanReviewedAt(Date deanReviewedAt) {
        this.deanReviewedAt = deanReviewedAt;
    }

    public Date getVcReviewedAt() {
        return vcReviewedAt;
    }

    public void setVcReviewedAt(Date vcReviewedAt) {
        this.vcReviewedAt = vcReviewedAt;
    }

    public Date getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(Date createdAt) {
        this.createdAt = createdAt;
    }

    public Date getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(Date updatedAt) {
        this.updatedAt = updatedAt;
    }
}

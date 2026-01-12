package com.example.api_score.model;

import com.example.api_score.appUser.AppUser;
import jakarta.persistence.*;

import java.math.BigDecimal;

@Entity
@Table(name = "faculty_profiles")
public class FacultyProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "profile_id")
    private Long profileId;

    @OneToOne
    @JoinColumn(name = "user_id", referencedColumnName = "user_id")
    private AppUser user;

    @Column(name = "qualifications")
    private String qualifications;

    @Column(name = "present_designation")
    private String presentDesignation;

    @Column(name = "pay_scale")
    private String payScale;

    @Column(name = "gross_pay")
    private BigDecimal grossPay;

    @Column(name = "specialization")
    private String specialization;

    @Column(name = "current_interest")
    private String currentInterest;

    // Getters and Setters
    public Long getProfileId() {
        return profileId;
    }

    public void setProfileId(Long profileId) {
        this.profileId = profileId;
    }

    public AppUser getUser() {
        return user;
    }

    public void setUser(AppUser user) {
        this.user = user;
    }

    public String getQualifications() {
        return qualifications;
    }

    public void setQualifications(String qualifications) {
        this.qualifications = qualifications;
    }

    public String getPresentDesignation() {
        return presentDesignation;
    }

    public void setPresentDesignation(String presentDesignation) {
        this.presentDesignation = presentDesignation;
    }

    public String getPayScale() {
        return payScale;
    }

    public void setPayScale(String payScale) {
        this.payScale = payScale;
    }

    public BigDecimal getGrossPay() {
        return grossPay;
    }

    public void setGrossPay(BigDecimal grossPay) {
        this.grossPay = grossPay;
    }

    public String getSpecialization() {
        return specialization;
    }

    public void setSpecialization(String specialization) {
        this.specialization = specialization;
    }

    public String getCurrentInterest() {
        return currentInterest;
    }

    public void setCurrentInterest(String currentInterest) {
        this.currentInterest = currentInterest;
    }
}

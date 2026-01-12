package com.example.api_score.model;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "professional_memberships")
public class ProfessionalMembership {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "membership_id")
    private Long membershipId;

    @ManyToOne
    @JoinColumn(name = "form_id", referencedColumnName = "form_id")
    private AssessmentForm assessmentForm;

    @Column(name = "body_name")
    private String bodyName;

    @Column(name = "membership_id_number")
    private String membershipIdNumber;

    @Column(name = "membership_type")
    private String membershipType;

    @Column(name = "self_api_score")
    private BigDecimal selfApiScore;

    @Column(name = "hod_api_score")
    private BigDecimal hodApiScore;

    // Getters and Setters
    public Long getMembershipId() {
        return membershipId;
    }

    public void setMembershipId(Long membershipId) {
        this.membershipId = membershipId;
    }

    public AssessmentForm getAssessmentForm() {
        return assessmentForm;
    }

    public void setAssessmentForm(AssessmentForm assessmentForm) {
        this.assessmentForm = assessmentForm;
    }

    public String getBodyName() {
        return bodyName;
    }

    public void setBodyName(String bodyName) {
        this.bodyName = bodyName;
    }

    public String getMembershipIdNumber() {
        return membershipIdNumber;
    }

    public void setMembershipIdNumber(String membershipIdNumber) {
        this.membershipIdNumber = membershipIdNumber;
    }

    public String getMembershipType() {
        return membershipType;
    }

    public void setMembershipType(String membershipType) {
        this.membershipType = membershipType;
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

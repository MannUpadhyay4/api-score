package com.example.api_score.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "research_papers")
public class ResearchPaper {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "paper_id")
    private Long paperId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "form_id", nullable = false)
    @NotNull(message = "Assessment form is required")
    private AssessmentForm assessmentForm;

    @OneToMany(mappedBy = "researchPaper", cascade = CascadeType.ALL, orphanRemoval = true)
    @Size(min = 1, message = "At least one author is required")
    private Set<PaperAuthor> authors = new HashSet<>();

    @Column(name = "title")
    @NotBlank(message = "Title is required")
    @Size(max = 500, message = "Title must be less than 500 characters")
    private String title;

    @Column(name = "publication_reference")
    @Size(max = 500, message = "Publication reference too long")
    private String publicationReference;

    @Column(name = "publication_type")
    @Pattern(regexp = "IJ|NJ|IC|NC", message = "Invalid publication type")
    private String publicationType;

    @Column(name = "impact_factor")
    @DecimalMin(value = "0.0", message = "Impact factor must be non-negative")
    @DecimalMax(value = "100.0", message = "Impact factor unrealistically high")
    private BigDecimal impactFactor;

    @Column(name = "is_indexed")
    private Boolean isIndexed;

    @Column(name = "self_api_score")
    @DecimalMin(value = "0.0", message = "Score must be non-negative")
    private BigDecimal selfApiScore;

    @Column(name = "hod_api_score")
    @DecimalMin(value = "0.0", message = "Score must be non-negative")
    private BigDecimal hodApiScore;

    @Column(name = "hod_remarks")
    @Size(max = 2000, message = "Remarks too long")
    private String hodRemarks;

    public Long getPaperId() {
        return paperId;
    }

    public void setPaperId(Long paperId) {
        this.paperId = paperId;
    }

    public AssessmentForm getAssessmentForm() {
        return assessmentForm;
    }

    public void setAssessmentForm(AssessmentForm assessmentForm) {
        this.assessmentForm = assessmentForm;
    }

    public Set<PaperAuthor> getAuthors() {
        return authors;
    }

    public void setAuthors(Set<PaperAuthor> authors) {
        this.authors = authors;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getPublicationReference() {
        return publicationReference;
    }

    public void setPublicationReference(String publicationReference) {
        this.publicationReference = publicationReference;
    }

    public String getPublicationType() {
        return publicationType;
    }

    public void setPublicationType(String publicationType) {
        this.publicationType = publicationType;
    }

    public BigDecimal getImpactFactor() {
        return impactFactor;
    }

    public void setImpactFactor(BigDecimal impactFactor) {
        this.impactFactor = impactFactor;
    }

    public Boolean getIndexed() {
        return isIndexed;
    }

    public void setIndexed(Boolean indexed) {
        isIndexed = indexed;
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

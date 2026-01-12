package com.example.api_score.model;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.util.Set;
import java.util.HashSet;

@Entity
@Table(name = "books_chapters")
public class BookChapter {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "book_id")
    private Long bookId;

    @ManyToOne
    @JoinColumn(name = "form_id", referencedColumnName = "form_id")
    private AssessmentForm assessmentForm;

    @Column(name = "type")
    private String type;

    @Column(name = "title")
    private String title;

    @OneToMany(mappedBy = "bookChapter", cascade = CascadeType.ALL, orphanRemoval = true)
    private Set<BookAuthor> authors = new HashSet<>();

    @Column(name = "publisher")
    private String publisher;

    @Column(name = "publisher_level")
    private String publisherLevel;

    @Column(name = "isbn_issn")
    private String isbnIssn;

    @Column(name = "is_peer_reviewed")
    private Boolean isPeerReviewed;

    @Column(name = "self_api_score")
    private BigDecimal selfApiScore;

    @Column(name = "hod_api_score")
    private BigDecimal hodApiScore;

    // Getters and Setters
    public Long getBookId() {
        return bookId;
    }

    public void setBookId(Long bookId) {
        this.bookId = bookId;
    }

    public AssessmentForm getAssessmentForm() {
        return assessmentForm;
    }

    public void setAssessmentForm(AssessmentForm assessmentForm) {
        this.assessmentForm = assessmentForm;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public Set<BookAuthor> getAuthors() {
        return authors;
    }

    public void setAuthors(Set<BookAuthor> authors) {
        this.authors = authors;
    }

    public String getPublisher() {
        return publisher;
    }

    public void setPublisher(String publisher) {
        this.publisher = publisher;
    }

    public String getPublisherLevel() {
        return publisherLevel;
    }

    public void setPublisherLevel(String publisherLevel) {
        this.publisherLevel = publisherLevel;
    }

    public String getIsbnIssn() {
        return isbnIssn;
    }

    public void setIsbnIssn(String isbnIssn) {
        this.isbnIssn = isbnIssn;
    }

    public Boolean getPeerReviewed() {
        return isPeerReviewed;
    }

    public void setPeerReviewed(Boolean peerReviewed) {
        isPeerReviewed = peerReviewed;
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

package com.example.api_score.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "paper_authors")
public class PaperAuthor {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "author_id")
    private Long authorId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "paper_id", nullable = false)
    private ResearchPaper researchPaper;

    @Column(name = "name", nullable = false)
    private String name;

    @Column(name = "author_order", nullable = false)
    private Integer authorOrder;

    @Enumerated(EnumType.STRING)
    @Column(name = "author_role")
    private AuthorRole role;

    public enum AuthorRole {
        FIRST,
        CORRESPONDING,
        SUPERVISOR,
        MENTOR,
        OTHER
    }
}

package com.example.api_score.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "book_authors")
public class BookAuthor {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "author_id")
    private Long authorId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "book_id", nullable = false)
    private BookChapter bookChapter;

    @Column(name = "name", nullable = false)
    private String name;

    @Column(name = "author_order", nullable = false)
    private Integer authorOrder;

    @Enumerated(EnumType.STRING)
    @Column(name = "author_role")
    private AuthorRole role;

    public enum AuthorRole {
        FIRST,
        OTHER
    }
}

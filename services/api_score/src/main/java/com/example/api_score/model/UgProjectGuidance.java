package com.example.api_score.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "ug_projects_guidance")
public class UgProjectGuidance {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ug_project_id")
    private Long ugProjectId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "form_id", nullable = false)
    private AssessmentForm assessmentForm;

    @Column(name = "num_projects")
    private Integer numProjects;

    @Column(name = "num_students")
    private Integer numStudents;
}

package com.example.api_score.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "examination_duties")
public class ExaminationDuty {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "duty_id")
    private Long dutyId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "form_id", nullable = false)
    private AssessmentForm assessmentForm;

    @Enumerated(EnumType.STRING)
    @Column(name = "activity_type")
    private ActivityType activityType;

    @Enumerated(EnumType.STRING)
    @Column(name = "class_type")
    private ClassType classType;

    private Integer t1Count;
    private Integer t2Count;
    private Integer t3Count;
    private Integer allottedCount;
    private Integer performedCount;

    public enum ActivityType {
        Q_PAPER_SET,
        EVALUATED,
        PRACTICAL_EXAM,
        INVIGILATION
    }

    public enum ClassType {
        UG,
        PG
    }
}

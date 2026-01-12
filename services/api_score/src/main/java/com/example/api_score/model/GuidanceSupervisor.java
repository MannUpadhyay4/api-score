package com.example.api_score.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "guidance_supervisors")
public class GuidanceSupervisor {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "supervisor_id")
    private Long supervisorId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "guidance_id", nullable = false)
    private ResearchGuidance researchGuidance;

    @Column(name = "name", nullable = false)
    private String name;

    @Enumerated(EnumType.STRING)
    @Column(name = "supervisor_role")
    private SupervisorRole role;

    public enum SupervisorRole {
        MAIN,
        JOINT
    }
}

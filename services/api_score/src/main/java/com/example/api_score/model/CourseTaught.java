package com.example.api_score.model;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "courses_taught")
public class CourseTaught {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "course_id")
    private Long courseId;

    @ManyToOne
    @JoinColumn(name = "form_id", referencedColumnName = "form_id")
    private AssessmentForm assessmentForm;

    @Column(name = "semester")
    private String semester;

    @Column(name = "course_code")
    private String courseCode;

    @Column(name = "course_title")
    private String courseTitle;

    @Column(name = "contact_hours_per_week")
    private Integer contactHoursPerWeek;

    @Column(name = "scheduled_hours")
    private Integer scheduledHours;

    @Column(name = "engaged_hours")
    private Integer engagedHours;

    @Column(name = "self_api_score")
    private BigDecimal selfApiScore;

    @Column(name = "hod_api_score")
    private BigDecimal hodApiScore;

    @Column(name = "hod_remarks")
    private String hodRemarks;

    @Column(name = "knowledge_resources_consulted", columnDefinition="TEXT")
    private String knowledgeResourcesConsulted;

    @Column(name = "knowledge_resources_prescribed", columnDefinition="TEXT")
    private String knowledgeResourcesPrescribed;

    @Column(name = "additional_resources_provided", columnDefinition="TEXT")
    private String additionalResourcesProvided;

    @Column(name = "innovative_teaching_methods", columnDefinition="TEXT")
    private String innovativeTeachingMethods;

    @Column(name = "syllabus_modifications", columnDefinition="TEXT")
    private String syllabusModifications;

    @Column(name = "beyond_syllabus_coverage", columnDefinition="TEXT")
    private String beyondSyllabusCoverage;

    // Getters and Setters
    public Long getCourseId() {
        return courseId;
    }

    public void setCourseId(Long courseId) {
        this.courseId = courseId;
    }

    public AssessmentForm getAssessmentForm() {
        return assessmentForm;
    }

    public void setAssessmentForm(AssessmentForm assessmentForm) {
        this.assessmentForm = assessmentForm;
    }

    public String getSemester() {
        return semester;
    }

    public void setSemester(String semester) {
        this.semester = semester;
    }

    public String getCourseCode() {
        return courseCode;
    }

    public void setCourseCode(String courseCode) {
        this.courseCode = courseCode;
    }

    public String getCourseTitle() {
        return courseTitle;
    }

    public void setCourseTitle(String courseTitle) {
        this.courseTitle = courseTitle;
    }

    public Integer getContactHoursPerWeek() {
        return contactHoursPerWeek;
    }

    public void setContactHoursPerWeek(Integer contactHoursPerWeek) {
        this.contactHoursPerWeek = contactHoursPerWeek;
    }

    public Integer getScheduledHours() {
        return scheduledHours;
    }

    public void setScheduledHours(Integer scheduledHours) {
        this.scheduledHours = scheduledHours;
    }

    public Integer getEngagedHours() {
        return engagedHours;
    }

    public void setEngagedHours(Integer engagedHours) {
        this.engagedHours = engagedHours;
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

    public String getKnowledgeResourcesConsulted() {
        return knowledgeResourcesConsulted;
    }

    public void setKnowledgeResourcesConsulted(String knowledgeResourcesConsulted) {
        this.knowledgeResourcesConsulted = knowledgeResourcesConsulted;
    }

    public String getKnowledgeResourcesPrescribed() {
        return knowledgeResourcesPrescribed;
    }

    public void setKnowledgeResourcesPrescribed(String knowledgeResourcesPrescribed) {
        this.knowledgeResourcesPrescribed = knowledgeResourcesPrescribed;
    }

    public String getAdditionalResourcesProvided() {
        return additionalResourcesProvided;
    }

    public void setAdditionalResourcesProvided(String additionalResourcesProvided) {
        this.additionalResourcesProvided = additionalResourcesProvided;
    }

    public String getInnovativeTeachingMethods() {
        return innovativeTeachingMethods;
    }

    public void setInnovativeTeachingMethods(String innovativeTeachingMethods) {
        this.innovativeTeachingMethods = innovativeTeachingMethods;
    }

    public String getSyllabusModifications() {
        return syllabusModifications;
    }

    public void setSyllabusModifications(String syllabusModifications) {
        this.syllabusModifications = syllabusModifications;
    }

    public String getBeyondSyllabusCoverage() {
        return beyondSyllabusCoverage;
    }

    public void setBeyondSyllabusCoverage(String beyondSyllabusCoverage) {
        this.beyondSyllabusCoverage = beyondSyllabusCoverage;
    }
}

package com.aion.backend.entity;

import jakarta.persistence.*;

import java.time.LocalDate;
import java.util.UUID;

@Entity
@Table(name = "research")
public class Research extends BaseEntity {

    @Id
    @GeneratedValue
    @Column(name = "research_id")
    private UUID researchId;

    @Column(name = "research_name", nullable = false, length = 500)
    private String researchName;

    @ManyToOne
    @JoinColumn(name = "project_id", referencedColumnName = "project_id")
    private Project project;

    private String hypothesis;

    @Column(name = "start_date")
    private LocalDate startDate;

    @Column(name = "deadline_date")
    private LocalDate deadlineDate;

    public UUID getResearchId() { return researchId; }
    public void setResearchId(UUID researchId) { this.researchId = researchId; }

    public String getResearchName() { return researchName; }
    public void setResearchName(String researchName) { this.researchName = researchName; }

    public Project getProject() { return project; }
    public void setProject(Project project) { this.project = project; }

    public String getHypothesis() { return hypothesis; }
    public void setHypothesis(String hypothesis) { this.hypothesis = hypothesis; }

    public LocalDate getStartDate() { return startDate; }
    public void setStartDate(LocalDate startDate) { this.startDate = startDate; }

    public LocalDate getDeadlineDate() { return deadlineDate; }
    public void setDeadlineDate(LocalDate deadlineDate) { this.deadlineDate = deadlineDate; }
}
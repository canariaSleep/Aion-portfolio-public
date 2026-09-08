package com.aion.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;
import java.util.UUID;

public class ResearchCreateRequest {

    @NotBlank(message = "Research name is required.")
    @Size(max = 500, message = "Please enter a research name of 500 characters or fewer.")
    private String researchName;

    private UUID projectId;

    private String hypothesis;

    private LocalDate startDate;

    private LocalDate deadlineDate;

    public String getResearchName() { return researchName; }
    public void setResearchName(String researchName) { this.researchName = researchName; }

    public UUID getProjectId() { return projectId; }
    public void setProjectId(UUID projectId) { this.projectId = projectId; }

    public String getHypothesis() { return hypothesis; }
    public void setHypothesis(String hypothesis) { this.hypothesis = hypothesis; }

    public LocalDate getStartDate() { return startDate; }
    public void setStartDate(LocalDate startDate) { this.startDate = startDate; }

    public LocalDate getDeadlineDate() { return deadlineDate; }
    public void setDeadlineDate(LocalDate deadlineDate) { this.deadlineDate = deadlineDate; }
}
package com.aion.backend.dto;

import com.aion.backend.entity.Research;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

public class ResearchResponse {

    private UUID researchId;
    private String researchName;
    private UUID projectId;
    private String projectName;
    private String hypothesis;
    private LocalDate startDate;
    private LocalDate deadlineDate;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public static ResearchResponse from(Research research) {
        ResearchResponse response = new ResearchResponse();
        response.researchId = research.getResearchId();
        response.researchName = research.getResearchName();
        if (research.getProject() != null) {
            response.projectId = research.getProject().getProjectId();
            response.projectName = research.getProject().getProjectName();
        }
        response.hypothesis = research.getHypothesis();
        response.startDate = research.getStartDate();
        response.deadlineDate = research.getDeadlineDate();
        response.createdAt = research.getCreatedAt();
        response.updatedAt = research.getUpdatedAt();
        return response;
    }

    public UUID getResearchId() { return researchId; }
    public String getResearchName() { return researchName; }
    public UUID getProjectId() { return projectId; }
    public String getProjectName() { return projectName; }
    public String getHypothesis() { return hypothesis; }
    public LocalDate getStartDate() { return startDate; }
    public LocalDate getDeadlineDate() { return deadlineDate; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
}
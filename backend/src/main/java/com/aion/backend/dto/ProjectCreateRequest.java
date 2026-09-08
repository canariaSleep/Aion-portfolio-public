package com.aion.backend.dto;

import com.aion.backend.entity.ProjectPeriod;
import com.aion.backend.entity.ProjectStatus;

import java.time.LocalDate;
import java.util.UUID;

public class ProjectCreateRequest {

    private String projectName;
    private ProjectStatus status;
    private ProjectPeriod period;
    private LocalDate projectDeadline;
    private UUID userId;
    
    
    private UUID goalId;

    public String getProjectName() { return projectName; }
    public ProjectStatus getStatus() { return status; }
    public ProjectPeriod getPeriod() { return period; }
    public LocalDate getProjectDeadline() { return projectDeadline; }
    public UUID getUserId() { return userId; }
    

    public UUID getGoalId() { return goalId; }
}
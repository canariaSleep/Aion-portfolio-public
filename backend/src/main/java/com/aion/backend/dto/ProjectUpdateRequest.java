package com.aion.backend.dto;

import com.aion.backend.entity.Goal;
import com.aion.backend.entity.ProjectPeriod;
import com.aion.backend.entity.ProjectStatus;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;
import java.util.UUID;

public class ProjectUpdateRequest {

    @NotBlank(message = "You need ProjectName.")
    @Size(max = 500, message = "Please enter a project name of 500 characters or fewer.")
    private String projectName;

    private LocalDate projectDeadline;

    @NotNull(message = "You need ProjectStatus.")
    private ProjectStatus status;

    @NotNull(message = "You need userId.")
    private UUID userId;

    @NotNull(message = "You need projectPeriod.")
    private ProjectPeriod period;

    private Goal goal;


    public String getProjectName() {
        return projectName;
    }

    public void setProjectName(String projectName) {
        this.projectName = projectName;
    }

    public LocalDate getProjectDeadline() {
        return projectDeadline;
    }

    public void setProjectDeadline(LocalDate projectDeadline) {
        this.projectDeadline = projectDeadline;
    }

    public ProjectStatus getStatus() {
        return status;
    }

    public void setStatus(ProjectStatus status) {
        this.status = status;
    }

    public UUID getUserId() {
        return userId;
    }

    public void setUserId(UUID userId) {
        this.userId = userId;
    }

    public ProjectPeriod getPeriod() {
        return period;
    }

    public void setPeriod(ProjectPeriod period) {
        this.period = period;
    }

    public Goal getGoal() {
        return goal;
    }

    public void setGoal(Goal goal) {
        this.goal = goal;
    }
}
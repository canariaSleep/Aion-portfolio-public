package com.aion.backend.dto;

import com.aion.backend.entity.Project;
import com.aion.backend.entity.ProjectPeriod;
import com.aion.backend.entity.ProjectStatus;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;
import java.util.List;
import java.util.ArrayList;
import java.util.stream.Collectors;

public class ProjectResponse {

    private UUID projectId;
    private String projectName;
    private LocalDate projectDeadline;
    private ProjectStatus status;
    private ProjectPeriod period;

    private UUID userId;
    private String userName;

    private UUID goalId;
    private String goalName;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private LocalDateTime deletedAt;


    private List<TaskResponse> tasks;

    public static ProjectResponse from(Project project) {
        ProjectResponse response = new ProjectResponse();
        response.projectId = project.getProjectId();
        response.projectName = project.getProjectName();
        response.projectDeadline = project.getProjectDeadline();
        response.period = project.getPeriod();
        response.status = project.getStatus();

        if (project.getUser() != null) {
            response.userId = project.getUser().getUserId();
            response.userName = project.getUser().getUserName();
        }

        if (project.getGoal() != null) {
            response.goalId = project.getGoal().getGoalId();
            response.goalName = project.getGoal().getGoalName();
        }

        if (project.getTasks() != null) {
            response.tasks = project.getTasks().stream()
                .filter(task -> task.getDeletedAt() == null)
                .map(TaskResponse::from)
                .collect(Collectors.toList());
        } else {
            response.tasks = new ArrayList<>();
        }

        response.createdAt = project.getCreatedAt();
        response.updatedAt = project.getUpdatedAt();
        response.deletedAt = project.getDeletedAt();

        return response;
    }

    public UUID getProjectId() { return projectId; }
    public String getProjectName() { return projectName; }
    public LocalDate getProjectDeadline() { return projectDeadline; }
    public ProjectStatus getStatus() { return status; }
    public ProjectPeriod getPeriod() { return period; }
    public UUID getUserId() { return userId; }
    public String getUserName() { return userName; }
    public UUID getGoalId() { return goalId; }
    public String getGoalName() { return goalName; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public LocalDateTime getDeletedAt() { return deletedAt; }

    public List<TaskResponse> getTasks() { return tasks; }
}
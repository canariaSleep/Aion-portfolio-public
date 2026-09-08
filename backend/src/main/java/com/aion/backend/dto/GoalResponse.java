package com.aion.backend.dto;

import com.aion.backend.entity.Goal;
import com.aion.backend.entity.GoalType;
import com.aion.backend.entity.GoalStatus;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;
import java.util.List;
import java.util.ArrayList;
import java.util.stream.Collectors;

public class GoalResponse {

    private UUID goalId;
    private String goalName;
    private LocalDate goalDeadline;
    private GoalType type;
    private GoalStatus status;

    private UUID userId;
    private String userName;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private LocalDateTime deletedAt;


    private List<ProjectResponse> projects;

    public static GoalResponse from(Goal goal) {
        GoalResponse response = new GoalResponse();
        response.goalId = goal.getGoalId();
        response.goalName = goal.getGoalName();
        response.goalDeadline = goal.getGoalDeadline();
        response.type = goal.getType();
        response.status = goal.getStatus();

        if (goal.getUser() != null) {
            response.userId = goal.getUser().getUserId();
            response.userName = goal.getUser().getUserName();
        }


        if (goal.getProjects() != null) {
            response.projects = goal.getProjects().stream()
                .filter(project -> project.getDeletedAt() == null)
                .map(ProjectResponse::from)
                .collect(Collectors.toList());
        } else {
            response.projects = new ArrayList<>();
        }

        response.createdAt = goal.getCreatedAt();
        response.updatedAt = goal.getUpdatedAt();
        response.deletedAt = goal.getDeletedAt();

        return response;
    }

    public UUID getGoalId() { return goalId; }
    public String getGoalName() { return goalName; }
    public LocalDate getGoalDeadline() { return goalDeadline; }
    public GoalType getType() { return type; }
    public GoalStatus getStatus() { return status; }
    public UUID getUserId() { return userId; }
    public String getUserName() { return userName; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public LocalDateTime getDeletedAt() { return deletedAt; }


    public List<ProjectResponse> getProjects() { return projects; }
}
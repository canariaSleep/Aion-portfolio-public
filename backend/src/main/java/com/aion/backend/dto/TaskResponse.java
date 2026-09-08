package com.aion.backend.dto;

import com.aion.backend.entity.Task;
import com.aion.backend.entity.TaskStatus;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

public class TaskResponse {

    private UUID taskId;
    private String taskName;
    private TaskStatus status;
    private String instruction;
    private Integer priority;
    private LocalDate taskDeadline;
    private UUID userId;
    private String userName;

    private UUID projectId;
    private String projectName;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private LocalDateTime deletedAt;

    public static TaskResponse from(Task task) {
        TaskResponse response = new TaskResponse();
        response.taskId = task.getTaskId();
        response.taskName = task.getTaskName();
        response.status = task.getTaskStatus();
        response.instruction = task.getInstruction();
        response.priority = task.getPriority();
        response.taskDeadline = task.getTaskDeadline();

        if (task.getUser() != null) {
            response.userId = task.getUser().getUserId();
            response.userName = task.getUser().getUserName();
        }

        if (task.getProject() != null) {
            response.projectId = task.getProject().getProjectId();
            response.projectName = task.getProject().getProjectName();
        }

        response.createdAt = task.getCreatedAt();
        response.updatedAt = task.getUpdatedAt();
        response.deletedAt = task.getDeletedAt();
        return response;
    }


    public UUID getTaskId() { return taskId; }
    public String getTaskName() { return taskName; }
    public TaskStatus getStatus() { return status; }
    public String getInstruction() { return instruction; }
    public Integer getPriority() { return priority; }
    public LocalDate getTaskDeadline() { return taskDeadline; }
    public UUID getUserId() { return userId; }
    public String getUserName() { return userName; }
    public UUID getProjectId() { return projectId; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public String getProjectName() { return projectName; }
}
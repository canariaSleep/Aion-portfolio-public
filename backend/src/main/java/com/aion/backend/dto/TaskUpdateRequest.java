package com.aion.backend.dto;

import com.aion.backend.entity.TaskStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;
import java.util.UUID;

public class TaskUpdateRequest {

    @NotBlank(message = "You need TaskName.")
    @Size(max = 500, message = "Please enter a task name of 500 characters or fewer.")
    private String taskName;

    private LocalDate taskDeadline;

    @NotNull(message = "You need Status.")
    private TaskStatus status;

    private String instruction;
    private Integer priority;
    private UUID projectId;

    // --- Getter / Setter ---

    public String getTaskName() { return taskName; }
    public void setTaskName(String taskName) { this.taskName = taskName; }

    public LocalDate getTaskDeadline() { return taskDeadline; }
    public void setTaskDeadline(LocalDate taskDeadline) { this.taskDeadline = taskDeadline; }

    public TaskStatus getStatus() { return status; }
    public void setStatus(TaskStatus status) { this.status = status; }

    public String getInstruction() { return instruction; }
    public void setInstruction(String instruction) { this.instruction = instruction; }

    public Integer getPriority() { return priority; }
    public void setPriority(Integer priority) { this.priority = priority; }

    public UUID getProjectId() { return projectId; }
    public void setProjectId(UUID projectId) { this.projectId = projectId; }
}
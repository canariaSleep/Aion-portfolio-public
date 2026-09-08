package com.aion.backend.service;

import com.aion.backend.dto.TaskCreateRequest;
import com.aion.backend.dto.TaskResponse;
import com.aion.backend.dto.TaskUpdateRequest;
import com.aion.backend.entity.Task;
import com.aion.backend.entity.Project;
import com.aion.backend.entity.User;

import com.aion.backend.exception.TaskNotFoundException;
import com.aion.backend.exception.UserNotFoundException;
import com.aion.backend.exception.ProjectNotFoundException;
import com.aion.backend.repository.TaskRepository;
import com.aion.backend.repository.UserRepository;
import com.aion.backend.repository.ProjectRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
@Transactional(readOnly = true)
public class TaskService {

    private final TaskRepository taskRepository;
    private final UserRepository userRepository;
    private final ProjectRepository projectRepository;

    // 1. コンストラクタで ProjectRepository も受け取るように修正
    public TaskService(TaskRepository taskRepository, UserRepository userRepository, ProjectRepository projectRepository) {
        this.taskRepository = taskRepository;
        this.userRepository = userRepository;
        this.projectRepository = projectRepository;
    }

    public List<TaskResponse> getTasks() {
        return taskRepository.findByDeletedAtIsNull().stream()
            .map(TaskResponse::from)
            .toList();
    }

    public TaskResponse getTaskById(UUID taskId) {
        Task task = taskRepository.findByTaskIdAndDeletedAtIsNull(taskId)
            .orElseThrow(() -> new TaskNotFoundException("Task not found with id: " + taskId));

        return TaskResponse.from(task);
    }
    
    @Transactional
    public TaskResponse updateTask(UUID taskId, TaskUpdateRequest request) {
        Task existingTask = taskRepository.findByTaskIdAndDeletedAtIsNull(taskId)
            .orElseThrow(() -> new TaskNotFoundException("Task not found with id: " + taskId));

        existingTask.setTaskName(request.getTaskName());
        existingTask.setTaskDeadline(request.getTaskDeadline());
        existingTask.setTaskStatus(request.getStatus());
        existingTask.setInstruction(request.getInstruction());
        existingTask.setPriority(request.getPriority());

        Task updatedTask = taskRepository.save(existingTask);
        return TaskResponse.from(updatedTask);
    }

    @Transactional
    public TaskResponse createTask(TaskCreateRequest request) {
        User user = userRepository.findById(request.getUserId())
            .orElseThrow(() -> new UserNotFoundException("User not found with id: " + request.getUserId()));

        // 2. projectId が存在する場合のみ Project を取得する
        Project project = null;
        if (request.getProjectId() != null) {
            project = projectRepository.findById(request.getProjectId())
                .orElseThrow(() -> new ProjectNotFoundException("Project not found with id: " + request.getProjectId()));
        }

        Task task = new Task();
        task.setTaskName(request.getTaskName());
        task.setTaskDeadline(request.getTaskDeadline());
        task.setTaskStatus(request.getStatus());
        task.setInstruction(request.getInstruction());
        task.setPriority(request.getPriority());
        task.setUser(user);
        task.setProject(project); // null の場合はそのまま null がセットされます

        Task savedTask = taskRepository.save(task);
        return TaskResponse.from(savedTask);
    }

    @Transactional
    public void deleteTask(UUID taskId) {
        Task task = taskRepository.findByTaskIdAndDeletedAtIsNull(taskId)
            .orElseThrow(() -> new TaskNotFoundException("Task not found with id: " + taskId));

        task.setDeletedAt(LocalDateTime.now());
        taskRepository.save(task);
    }
}
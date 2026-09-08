package com.aion.backend.service;

import com.aion.backend.dto.ProjectCreateRequest;
import com.aion.backend.dto.ProjectResponse;
import com.aion.backend.dto.ProjectUpdateRequest;
import com.aion.backend.entity.Goal;
import com.aion.backend.entity.Project;
import com.aion.backend.entity.User;
import com.aion.backend.exception.GoalNotFoundException;
import com.aion.backend.exception.ProjectNotFoundException;
import com.aion.backend.exception.UserNotFoundException;
import com.aion.backend.repository.GoalRepository;
import com.aion.backend.repository.ProjectRepository;
import com.aion.backend.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
@Transactional(readOnly = true)
public class ProjectService {

    private final ProjectRepository projectRepository;
    private final UserRepository userRepository;
    private final GoalRepository goalRepository;

    public ProjectService(ProjectRepository projectRepository, UserRepository userRepository, GoalRepository goalRepository) {
        this.projectRepository = projectRepository;
        this.userRepository = userRepository;
        this.goalRepository = goalRepository;
    }

    public List<ProjectResponse> getProjects() {
        return projectRepository.findByDeletedAtIsNull().stream()
            .map(ProjectResponse::from)
            .toList();
    }

    public ProjectResponse getProjectById(UUID projectId) {
        Project project = projectRepository.findByProjectIdAndDeletedAtIsNull(projectId)
            .orElseThrow(() -> new ProjectNotFoundException("Project not found with id: " + projectId));

        return ProjectResponse.from(project);
    }

    @Transactional
    public ProjectResponse createProject(ProjectCreateRequest request) {
        User user = userRepository.findById(request.getUserId())
            .orElseThrow(() -> new UserNotFoundException("User not found with id: " + request.getUserId()));

        Goal goal = null;
        if (request.getGoalId() != null) {
            goal = goalRepository.findById(request.getGoalId())
                .orElseThrow(() -> new GoalNotFoundException("Goal not found with id: " + request.getGoalId()));
        }

        Project project = new Project();
        project.setProjectName(request.getProjectName());
        project.setStatus(request.getStatus());
        project.setPeriod(request.getPeriod());
        project.setProjectDeadline(request.getProjectDeadline());
        project.setUser(user);
        project.setGoal(goal); // ← null の場合もそのままセットOK

        Project savedProject = projectRepository.save(project);
        return ProjectResponse.from(savedProject);
    }

    @Transactional
    public ProjectResponse updateProject(UUID projectId, ProjectUpdateRequest request) {
        Project existingProject = projectRepository.findByProjectIdAndDeletedAtIsNull(projectId)
            .orElseThrow(() -> new ProjectNotFoundException("Project not found with id: " + projectId));

        existingProject.setProjectName(request.getProjectName());
        existingProject.setStatus(request.getStatus());
        existingProject.setPeriod(request.getPeriod());
        existingProject.setProjectDeadline(request.getProjectDeadline());

        Project updatedProject = projectRepository.save(existingProject);
        return ProjectResponse.from(updatedProject);
    }

    @Transactional
    public void deleteProject(UUID projectId) {
        Project project = projectRepository.findByProjectIdAndDeletedAtIsNull(projectId)
            .orElseThrow(() -> new ProjectNotFoundException("Project not found with id: " + projectId));

        project.setDeletedAt(LocalDateTime.now());
        projectRepository.save(project);
    }
}
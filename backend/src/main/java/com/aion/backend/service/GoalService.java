package com.aion.backend.service;

import com.aion.backend.entity.Goal;
import com.aion.backend.entity.User;
import com.aion.backend.repository.GoalRepository;
import com.aion.backend.repository.UserRepository;

import com.aion.backend.dto.GoalCreateRequest;
import com.aion.backend.dto.GoalUpdateRequest;
import com.aion.backend.dto.GoalResponse;

import com.aion.backend.exception.GoalNotFoundException;
import com.aion.backend.exception.UserNotFoundException;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
@Transactional(readOnly = true)
public class GoalService {

    private final GoalRepository goalRepository;
    private final UserRepository userRepository;

    public GoalService(GoalRepository goalRepository, UserRepository userRepository) {
        this.goalRepository = goalRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public GoalResponse createGoal(GoalCreateRequest request) {
        User user = userRepository.findById(request.getUserId())
            .orElseThrow(() -> new UserNotFoundException("User not found with id: " + request.getUserId()));

        Goal goal = new Goal();
        goal.setGoalName(request.getGoalName());
        goal.setGoalDeadline(request.getGoalDeadline());
        goal.setType(request.getType());
        goal.setStatus(request.getStatus());
        goal.setUser(user);

        Goal savedGoal = goalRepository.save(goal);
        return GoalResponse.from(savedGoal);
    }

    public GoalResponse getGoalById(UUID goalId) {
        Goal goal = goalRepository.findByGoalIdAndDeletedAtIsNull(goalId)
            .orElseThrow(() -> new GoalNotFoundException("Goal not found with id: " + goalId));

        return GoalResponse.from(goal);
    }


    public List<GoalResponse> getGoals() {
        return goalRepository.findByDeletedAtIsNull().stream()
            .map(GoalResponse::from)
            .toList();
    }

    
    public List<GoalResponse> getGoalsByUserId(UUID userId) {
        return goalRepository.findByUser_UserIdAndDeletedAtIsNull(userId).stream()
            .map(GoalResponse::from)
            .toList();
    }

    @Transactional
    public GoalResponse updateGoal(UUID goalId, GoalUpdateRequest request) {
        Goal existingGoal = goalRepository.findById(goalId)
            .orElseThrow(() -> new GoalNotFoundException("Goal not found with id: " + goalId));

        existingGoal.setGoalName(request.getGoalName());
        existingGoal.setGoalDeadline(request.getGoalDeadline());
        existingGoal.setType(request.getType());
        existingGoal.setStatus(request.getStatus());

        Goal updatedGoal = goalRepository.save(existingGoal);
        return GoalResponse.from(updatedGoal);
    }

    @Transactional
    public void deleteGoal(UUID goalId) {
        Goal goal = goalRepository.findById(goalId)
            .orElseThrow(() -> new GoalNotFoundException("Goal not found with id: " + goalId));
            
        goal.setDeletedAt(LocalDateTime.now());
        goalRepository.save(goal);
    }
}
package com.aion.backend.repository;

import com.aion.backend.entity.Goal;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;
import java.util.List;
import java.util.Optional;

public interface GoalRepository extends JpaRepository<Goal,UUID>{

    List<Goal> findByDeletedAtIsNull();

    Optional<Goal> findByGoalIdAndDeletedAtIsNull(UUID goalId);
    List<Goal> findByUser_UserIdAndDeletedAtIsNull(UUID userId);

}
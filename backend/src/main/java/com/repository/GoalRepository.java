package com.repository;

import com.aion.backend.entity.Goal;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface GoalRepository extends JpaRepository<Goal,UUID>{

}
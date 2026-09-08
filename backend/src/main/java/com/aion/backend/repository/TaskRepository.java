package com.aion.backend.repository;

import com.aion.backend.entity.Task;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface TaskRepository extends JpaRepository<Task, UUID> {
    List<Task> findByDeletedAtIsNull();
    Optional<Task> findByTaskIdAndDeletedAtIsNull(UUID taskId);
}
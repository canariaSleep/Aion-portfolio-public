package com.aion.backend.repository;

import com.aion.backend.entity.Schedule;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface ScheduleRepository extends JpaRepository<Schedule, UUID> {

    List<Schedule> findByDeletedAtIsNull();

    Optional<Schedule> findByScheduleIdAndDeletedAtIsNull(UUID scheduleId);

    List<Schedule> findByUser_UserIdAndDeletedAtIsNull(UUID userId);
}
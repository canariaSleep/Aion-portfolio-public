package com.aion.backend.service;

import com.aion.backend.dto.ScheduleCreateRequest;
import com.aion.backend.dto.ScheduleResponse;
import com.aion.backend.dto.ScheduleUpdateRequest;
import com.aion.backend.entity.Schedule;
import com.aion.backend.entity.User;
import com.aion.backend.exception.UserNotFoundException;
import com.aion.backend.repository.ScheduleRepository;
import com.aion.backend.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
@Transactional(readOnly = true)
public class ScheduleService {

    private final ScheduleRepository scheduleRepository;
    private final UserRepository userRepository;

    public ScheduleService(ScheduleRepository scheduleRepository, UserRepository userRepository) {
        this.scheduleRepository = scheduleRepository;
        this.userRepository = userRepository;
    }

    public List<ScheduleResponse> getSchedules() {
        return scheduleRepository.findByDeletedAtIsNull().stream()
            .map(ScheduleResponse::from)
            .toList();
    }

    public List<ScheduleResponse> getSchedulesByUserId(UUID userId) {
        return scheduleRepository.findByUser_UserIdAndDeletedAtIsNull(userId).stream()
            .map(ScheduleResponse::from)
            .toList();
    }

    public ScheduleResponse getScheduleById(UUID scheduleId) {
        Schedule schedule = scheduleRepository.findByScheduleIdAndDeletedAtIsNull(scheduleId)
            .orElseThrow(() -> new RuntimeException("Schedule not found with id: " + scheduleId));

        return ScheduleResponse.from(schedule);
    }

    @Transactional
    public ScheduleResponse createSchedule(ScheduleCreateRequest request) {
        User user = userRepository.findById(request.getUserId())
            .orElseThrow(() -> new UserNotFoundException("User not found with id: " + request.getUserId()));

        Schedule schedule = new Schedule();
        schedule.setScheduleTitle(request.getScheduleTitle());
        schedule.setStartDate(request.getStartDate());
        schedule.setEndDate(request.getEndDate());
        schedule.setLocation(request.getLocation());
        schedule.setUser(user);

        Schedule savedSchedule = scheduleRepository.save(schedule);
        return ScheduleResponse.from(savedSchedule);
    }

    @Transactional
    public ScheduleResponse updateSchedule(UUID scheduleId, ScheduleUpdateRequest request) {
        Schedule existingSchedule = scheduleRepository.findByScheduleIdAndDeletedAtIsNull(scheduleId)
            .orElseThrow(() -> new RuntimeException("Schedule not found with id: " + scheduleId));

        existingSchedule.setScheduleTitle(request.getScheduleTitle());
        existingSchedule.setStartDate(request.getStartDate());
        existingSchedule.setEndDate(request.getEndDate());
        existingSchedule.setLocation(request.getLocation());

        Schedule updatedSchedule = scheduleRepository.save(existingSchedule);
        return ScheduleResponse.from(updatedSchedule);
    }

    @Transactional
    public void deleteSchedule(UUID scheduleId) {
        Schedule schedule = scheduleRepository.findByScheduleIdAndDeletedAtIsNull(scheduleId)
            .orElseThrow(() -> new RuntimeException("Schedule not found with id: " + scheduleId));

        schedule.setDeletedAt(LocalDateTime.now());
        scheduleRepository.save(schedule);
    }
}
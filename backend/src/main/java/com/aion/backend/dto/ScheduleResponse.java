package com.aion.backend.dto;

import com.aion.backend.entity.Schedule;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

public class ScheduleResponse {

    private UUID scheduleId;
    private String scheduleTitle;
    private LocalDate startDate;
    private LocalDate endDate;
    private String location;

    private UUID userId;
    private String userName;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private LocalDateTime deletedAt;

    public static ScheduleResponse from(Schedule schedule) {
        ScheduleResponse response = new ScheduleResponse();
        response.scheduleId = schedule.getScheduleId();
        response.scheduleTitle = schedule.getScheduleTitle();
        response.startDate = schedule.getStartDate();
        response.endDate = schedule.getEndDate();
        response.location = schedule.getLocation();

        if (schedule.getUser() != null) {
            response.userId = schedule.getUser().getUserId();
            response.userName = schedule.getUser().getUserName();
        }

        response.createdAt = schedule.getCreatedAt();
        response.updatedAt = schedule.getUpdatedAt();
        response.deletedAt = schedule.getDeletedAt();

        return response;
    }

    public UUID getScheduleId() { return scheduleId; }
    public String getScheduleTitle() { return scheduleTitle; }
    public LocalDate getStartDate() { return startDate; }
    public LocalDate getEndDate() { return endDate; }
    public String getLocation() { return location; }
    public UUID getUserId() { return userId; }
    public String getUserName() { return userName; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public LocalDateTime getDeletedAt() { return deletedAt; }
}
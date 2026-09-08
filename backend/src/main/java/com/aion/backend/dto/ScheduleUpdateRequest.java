package com.aion.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

public class ScheduleUpdateRequest {

    @NotBlank(message = "Schedule title is required.")
    @Size(max = 500, message = "Please enter a schedule title of 500 characters or fewer.")
    private String scheduleTitle;

    private String location;

    private LocalDate startDate;

    private LocalDate endDate;

    public String getScheduleTitle() { return scheduleTitle; }
    public void setScheduleTitle(String scheduleTitle) { this.scheduleTitle = scheduleTitle; }

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public LocalDate getStartDate() { return startDate; }
    public void setStartDate(LocalDate startDate) { this.startDate = startDate; }

    public LocalDate getEndDate() { return endDate; } // ★ deadlineDate から修正
    public void setEndDate(LocalDate endDate) { this.endDate = endDate; } // ★ deadlineDate から修正
}
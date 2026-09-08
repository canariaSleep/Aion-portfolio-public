package com.aion.backend.dto;

import com.aion.backend.entity.ActivityType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.time.LocalDateTime;
import java.util.UUID;

public class FavoriteActivityCreateRequest {

    @NotBlank(message = "Activity name is required.")
    @Size(max = 500, message = "Please enter a name of 500 characters or fewer.")
    private String name;

    @NotNull(message = "Activity type is required.")
    private ActivityType type;

    private UUID idolId;

    private LocalDateTime actDate;

    private String location;

    private Integer cost;

    private String memo;

    @NotNull(message = "User ID is required.")
    private UUID userId;

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public ActivityType getType() { return type; }
    public void setType(ActivityType type) { this.type = type; }

    public UUID getIdolId() { return idolId; }
    public void setIdolId(UUID idolId) { this.idolId = idolId; }

    public LocalDateTime getActDate() { return actDate; }
    public void setActDate(LocalDateTime actDate) { this.actDate = actDate; }

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public Integer getCost() { return cost; }
    public void setCost(Integer cost) { this.cost = cost; }

    public String getMemo() { return memo; }
    public void setMemo(String memo) { this.memo = memo; }

    public UUID getUserId() { return userId; }
    public void setUserId(UUID userId) { this.userId = userId; }
}
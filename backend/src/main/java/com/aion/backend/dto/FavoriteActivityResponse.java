package com.aion.backend.dto;

import com.aion.backend.entity.ActivityType;
import com.aion.backend.entity.FavoriteActivity;

import java.time.LocalDateTime;
import java.util.UUID;

public class FavoriteActivityResponse {

    private UUID favoriteActivityId;
    private String name;
    private ActivityType type;
    private UUID idolId;
    private String idolName;
    private LocalDateTime actDate;
    private String location;
    private Integer cost;
    private String memo;
    private UUID userId;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public static FavoriteActivityResponse from(FavoriteActivity activity) {
        FavoriteActivityResponse response = new FavoriteActivityResponse();
        response.favoriteActivityId = activity.getFavoriteActivityId();
        response.name = activity.getName();
        response.type = activity.getType();
        if (activity.getIdol() != null) {
            response.idolId = activity.getIdol().getIdolId();
            response.idolName = activity.getIdol().getIdolName();
        }
        response.actDate = activity.getActDate();
        response.location = activity.getLocation();
        response.cost = activity.getCost();
        response.memo = activity.getMemo();
        if (activity.getUser() != null) {
            response.userId = activity.getUser().getUserId();
        }
        response.createdAt = activity.getCreatedAt();
        response.updatedAt = activity.getUpdatedAt();
        return response;
    }

    public UUID getFavoriteActivityId() { return favoriteActivityId; }
    public String getName() { return name; }
    public ActivityType getType() { return type; }
    public UUID getIdolId() { return idolId; }
    public String getIdolName() { return idolName; }
    public LocalDateTime getActDate() { return actDate; }
    public String getLocation() { return location; }
    public Integer getCost() { return cost; }
    public String getMemo() { return memo; }
    public UUID getUserId() { return userId; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
}
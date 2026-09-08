package com.aion.backend.dto;

import com.aion.backend.entity.Idol;

import java.time.LocalDateTime;
import java.util.UUID;

public class IdolResponse {

    private UUID idolId;
    private String idolName;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public static IdolResponse from(Idol idol) {
        IdolResponse response = new IdolResponse();
        response.idolId = idol.getIdolId();
        response.idolName = idol.getIdolName();
        response.createdAt = idol.getCreatedAt();
        response.updatedAt = idol.getUpdatedAt();
        return response;
    }

    public UUID getIdolId() { return idolId; }
    public String getIdolName() { return idolName; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
}
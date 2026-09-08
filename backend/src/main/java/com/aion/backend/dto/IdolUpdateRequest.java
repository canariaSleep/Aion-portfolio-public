package com.aion.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import java.util.UUID;

public class IdolUpdateRequest {

    @NotBlank(message = "Idol name is required.")
    @Size(max = 100, message = "Please enter an idol name of 100 characters or fewer.")
    private String idolName;

    private UUID groupId;

    public String getIdolName() { return idolName; }
    public void setIdolName(String idolName) { this.idolName = idolName; }

    public UUID getGroupId() { return groupId; }
    public void setGroupId(UUID groupId) { this.groupId = groupId; }
}
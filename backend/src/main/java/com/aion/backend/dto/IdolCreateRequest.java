package com.aion.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.UUID;
import java.util.List;

public class IdolCreateRequest {

    @NotBlank(message = "Idol name is required.")
    @Size(max = 100, message = "Please enter an idol name of 100 characters or fewer.")
    private String idolName;

    private List<UUID> groupIds;

    @Size(max = 30, message = "Member color must be 30 characters or fewer.")
    private String memberColor;

    private LocalDate birthDate;

    private LocalDate debutDate;

    @Size(max = 50, message = "Birthplace must be 50 characters or fewer.")
    private String birthplace;

    @Size(max = 500, message = "Image URL must be 500 characters or fewer.")
    private String imageUrl;

    @Size(max = 100, message = "SNS account must be 100 characters or fewer.")
    private String snsAccount;

    private LocalTime birthTime;

    // --- Getters and Setters ---

    public String getIdolName() { return idolName; }
    public void setIdolName(String idolName) { this.idolName = idolName; }

    public List<UUID> getGroupIds() { return groupIds; }
    public void setGroupIds(List<UUID> groupIds) { this.groupIds = groupIds; }

    public String getMemberColor() { return memberColor; }
    public void setMemberColor(String memberColor) { this.memberColor = memberColor; }

    public LocalDate getBirthDate() { return birthDate; }
    public void setBirthDate(LocalDate birthDate) { this.birthDate = birthDate; }

    public LocalDate getDebutDate() { return debutDate; }
    public void setDebutDate(LocalDate debutDate) { this.debutDate = debutDate; }

    public String getBirthplace() { return birthplace; }
    public void setBirthplace(String birthplace) { this.birthplace = birthplace; }

    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }

    public String getSnsAccount() { return snsAccount; }
    public void setSnsAccount(String snsAccount) { this.snsAccount = snsAccount; }

    public LocalTime getBirthTime() { return birthTime; }
    public void setBirthTime(LocalTime birthTime) { this.birthTime = birthTime; }
}
package com.aion.backend.dto;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.UUID;

public class IdolResponseDto {
    private UUID idolId;
    private String idolName;
    private String memberColor;
    private LocalDate birthDate;
    private LocalTime birthTime;
    private LocalDate debutDate;
    private String birthplace;
    private String imageUrl;
    private String snsAccount;
    private List<GroupDto> groupMemberships;

    public static class GroupDto {
        private String groupName;
        private GroupInfo group;

        public GroupDto(String groupName, UUID groupId) {
            this.groupName = groupName;
            this.group = new GroupInfo(groupId, groupName);
        }

        public String getGroupName() { return groupName; }
        public GroupInfo getGroup() { return group; }
    }

    public static class GroupInfo {
        private UUID groupId;
        private String groupName;

        public GroupInfo(UUID groupId, String groupName) {
            this.groupId = groupId;
            this.groupName = groupName;
        }

        public UUID getGroupId() { return groupId; }
        public String getGroupName() { return groupName; }
    }

    // --- Getter & Setter ---
    public UUID getIdolId() { return idolId; }
    public void setIdolId(UUID idolId) { this.idolId = idolId; }

    public String getIdolName() { return idolName; }
    public void setIdolName(String idolName) { this.idolName = idolName; }

    public String getMemberColor() { return memberColor; }
    public void setMemberColor(String memberColor) { this.memberColor = memberColor; }

    public LocalDate getBirthDate() { return birthDate; }
    public void setBirthDate(LocalDate birthDate) { this.birthDate = birthDate; }
    
    public LocalDate getDebutDate() { return debutDate; }
    public void setDebutDate(LocalDate debutDate) { this.debutDate = debutDate; }   

    public LocalTime getBirthTime() { return birthTime; }
    public void setBirthTime(LocalTime birthTime) { this.birthTime = birthTime; }

    public String getBirthplace() { return birthplace; }
    public void setBirthplace(String birthplace) { this.birthplace = birthplace; }

    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }

    public String getSnsAccount() { return snsAccount; }
    public void setSnsAccount(String snsAccount) { this.snsAccount = snsAccount; }

    public List<GroupDto> getGroupMemberships() { return groupMemberships; }
    public void setGroupMemberships(List<GroupDto> groupMemberships) { this.groupMemberships = groupMemberships; }
}
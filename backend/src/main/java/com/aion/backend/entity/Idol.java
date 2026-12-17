package com.aion.backend.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import jakarta.persistence.CascadeType; 

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import java.util.Set;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.HashSet;
import java.util.Set;
import java.util.UUID;

@Entity
@Table(name = "idol")
public class Idol extends BaseEntity {

    @Id
    @GeneratedValue
    @Column(name = "idol_id")
    private UUID idolId;

    @Column(name = "idol_name", nullable = false, length = 100)
    private String idolName;

    @Column(name = "member_color", length = 30)
    private String memberColor;

    @Column(name = "birth_date")
    private LocalDate birthDate;

    @Column(name = "debut_date")
    private LocalDate debutDate;

    @Column(name = "birthplace", length = 50)
    private String birthplace;

    @Column(name = "image_url", length = 500)
    private String imageUrl;

    @Column(name = "sns_account", length = 100)
    private String snsAccount;

    private LocalTime birthTime;

    @OneToMany(mappedBy = "idol", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnoreProperties("idol")
    private Set<IdolGroupMembership> groupMemberships;
    // --- Getters and Setters ---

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

    public String getBirthplace() { return birthplace; }
    public void setBirthplace(String birthplace) { this.birthplace = birthplace; }

    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }

    public String getSnsAccount() { return snsAccount; }
    public void setSnsAccount(String snsAccount) { this.snsAccount = snsAccount; }

    public Set<IdolGroupMembership> getGroupMemberships() { return groupMemberships; }
    public void setGroupMemberships(Set<IdolGroupMembership> groupMemberships) { this.groupMemberships = groupMemberships; }

    public LocalTime getBirthTime() { return birthTime; }
    public void setBirthTime(LocalTime birthTime) { this.birthTime = birthTime; }
}
package com.aion.backend.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Column;
import jakarta.persistence.OneToMany;
import jakarta.persistence.JoinColumn;

import java.util.UUID;
import java.util.Set;
import java.util.HashSet;
import java.time.LocalDateTime;



@Entity
public class Idol{

    @Id
    @GeneratedValue
    @Column(name = "idol_id")
    private UUID idolId;

    @Column(nullable=false,length=100)
    private String idolName;

    @OneToMany(mappedBy = "idol")
    private Set<IdolGroupMembership> groupMemberships = new HashSet<>();

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private LocalDateTime deletedAt;

    public UUID getIdolId(){
        return idolId;
    }

    public void setIdolId(UUID id){
        this.idolId = id;
    }

    public String getIdolName(){
        return idolName;
    }

    public void setIdolName(String name){
        this.idolName = name;
    }

    public Set<IdolGroupMembership> getGroupMemberships() {
        return groupMemberships;
    }

    public void setGroupMemberships(Set<IdolGroupMembership> groupMemberships) {
        this.groupMemberships = groupMemberships;
    }

    public LocalDateTime getDeletedAt(){
        return deletedAt;
    }

    public void setDeletedAt(LocalDateTime time){
        this.deletedAt = time;
    }

    public LocalDateTime getUpdatedAt(){
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime time){
        this.updatedAt = time;
    }
}

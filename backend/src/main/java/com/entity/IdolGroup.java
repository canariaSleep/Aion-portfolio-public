package com.aion.backend.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Column;
import jakarta.persistence.OneToMany;

import java.util.UUID;
import java.util.Set;
import java.util.HashSet;
import java.time.LocalDateTime;

@Entity
@Table(name = "groups")
public class IdolGroup{

    @Id
    @GeneratedValue
    @Column(name = "group_id")
    private UUID groupId;

    @Column(nullable = false,length = 100)
    private String groupName;

    @OneToMany(mappedBy = "group")
    private Set<IdolGroupMembership> memberships = new HashSet<>();

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private LocalDateTime deletedAt;

    public UUID getGroupId(){
        return groupId;
    }

    public void setGroupId(UUID id){
        this.groupId = id;
    }

    public String getGroupName(){
        return groupName;
    }

    public void setGroupName(String name){
        this.groupName = name;
    }

    public Set<IdolGroupMembership> getMemberships(){
        return memberships;
    }

    public void setMemberships(Set<IdolGroupMembership> memberships){
        this.memberships = memberships;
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

package com.aion.backend.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;

import java.util.HashSet;
import java.util.Set;
import java.util.UUID;

@Entity
@Table(name = "groups")
public class IdolGroup extends BaseEntity {

    @Id
    @GeneratedValue
    @Column(name = "group_id")
    private UUID groupId;

    @Column(name = "group_name", nullable = false, length = 100)
    private String groupName;

    @OneToMany(mappedBy = "group")
    private Set<IdolGroupMembership> memberships = new HashSet<>();

    // Getters and Setters
    public UUID getGroupId() {
        return groupId;
    }

    public void setGroupId(UUID groupId) {
        this.groupId = groupId;
    }

    public String getGroupName() {
        return groupName;
    }

    public void setGroupName(String groupName) {
        this.groupName = groupName;
    }

    public Set<IdolGroupMembership> getMemberships() {
        return memberships;
    }

    public void setMemberships(Set<IdolGroupMembership> memberships) {
        this.memberships = memberships;
    }
}
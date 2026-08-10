package com.aion.backend.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Column;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.Table;

import java.util.UUID;
import java.time.LocalDate;

@Entity
@Table(name = "idol_group_membership")
public class IdolGroupMembership {

    @Id
    @GeneratedValue
    @Column(name = "membership_id")
    private UUID membershipId;

    @ManyToOne
    @JoinColumn(name = "idol_id", nullable = false)
    private Idol idol;

    @ManyToOne
    @JoinColumn(name = "group_id", nullable = false)
    private IdolGroup group;

    @Column(name = "joined_at")
    private LocalDate joinedAt;

    @Column(name = "left_at")
    private LocalDate leftAt;


    public UUID getMembershipId() {
        return membershipId;
    }

    public void setMembershipId(UUID membershipId) {
        this.membershipId = membershipId;
    }

    public Idol getIdol() {
        return idol;
    }

    public void setIdol(Idol idol) {
        this.idol = idol;
    }

    public IdolGroup getGroup() {
        return group;
    }

    public void setGroup(IdolGroup group) {
        this.group = group;
    }

    public LocalDate getJoinedAt() {
        return joinedAt;
    }

    public void setJoinedAt(LocalDate joinedAt) {
        this.joinedAt = joinedAt;
    }

    public LocalDate getLeftAt() {
        return leftAt;
    }

    public void setLeftAt(LocalDate leftAt) {
        this.leftAt = leftAt;
    }
}
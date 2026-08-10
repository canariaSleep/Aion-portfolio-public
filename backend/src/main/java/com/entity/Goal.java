package com.aion.backend.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Column;
import jakarta.persistence.Enumerated;
import jakarta.persistence.EnumType;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.JoinColumn;

import java.util.UUID;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
public class Goal{

    @Id
    @GeneratedValue
    @Column(name = "goal_id")
    private UUID goalId;

    @Column(nullable = false, length = 500)
    private String goalName;
    private LocalDate goalDeadline;
    @Enumerated(EnumType.STRING)
    private GoalType type;
    @Enumerated(EnumType.STRING)
    private GoalStatus status;

    @ManyToOne
    @JoinColumn(name="user_id",referencedColumnName = "user_id")
    private User user;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private LocalDateTime deletedAt;

    public UUID getGoalId(){
        return goalId;
    }

    public void setGoalId(UUID id){
        this.goalId = id;
    }

    public String getGoalName(){
        return goalName;
    }

    public void setGoalName(String name){
        this.goalName = name;
    }

    public LocalDate getGoalDeadline(){
        return goalDeadline;
    }

    public void setGoalDeadline(LocalDate goalDeadline){
        this.goalDeadline = goalDeadline;
    }

    public GoalType getGoalType (){
        return type;
    }

    public void setGoalType(GoalType type){
        this.type = type;
    }

    public GoalStatus getGoalStatus(){
        return status;
    }

    public void setGoalStatus(GoalStatus status){
        this.status = status;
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
package com.aion.backend.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Column;
import jakarta.persistence.Enumerated;
import jakarta.persistence.EnumType;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.JoinColumn;

import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.util.UUID;
import java.time.LocalDate;
import java.time.LocalDateTime;

import java.util.List;
import jakarta.persistence.OneToMany;
import jakarta.persistence.CascadeType;

@Entity
public class Goal extends BaseEntity{

    @Id
    @GeneratedValue
    @Column(name = "goal_id")
    private UUID goalId;

    @Column(nullable = false, length = 500)
    private String goalName;
    private LocalDate goalDeadline;
    @Enumerated(EnumType.STRING)
    @JdbcTypeCode(SqlTypes.NAMED_ENUM)
    private GoalType type;
    @Enumerated(EnumType.STRING)
    @JdbcTypeCode(SqlTypes.NAMED_ENUM)
    private GoalStatus status;

    @ManyToOne
    @JoinColumn(
        name="user_id",
        referencedColumnName = "user_id",
        nullable = false
        )
    private User user;

    @OneToMany(mappedBy = "goal", cascade = CascadeType.ALL)
    private List<Project> projects;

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

    public GoalType getType (){
        return type;
    }

    public void setType(GoalType type){
        this.type = type;
    }

    public GoalStatus getStatus(){
        return status;
    }

    public void setStatus(GoalStatus status){
        this.status = status;
    }

    public User getUser(){
        return user;
    }
    public void setUser(User user){
        this.user = user;
    }

    public List<Project> getProjects() { 
        return projects;
    }

}
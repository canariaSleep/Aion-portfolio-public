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
public class Project{

    @Id
    @GeneratedValue
    @Column(name = "project_id")
    private UUID projectId;

    @Column(nullable = false, length = 500)
    private String projectName;
    private LocalDate projectDeadline;

    @Enumerated(EnumType.STRING)
    private ProjectStatus status;
    @Enumerated(EnumType.STRING)
    private ProjectPeriod period;

    @ManyToOne
    @JoinColumn(name="goal_id",referencedColumnName = "goal_id")
    private Goal goal;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private LocalDateTime deletedAt;

    public UUID getProjectId(){
        return projectId;
    }

    public void setProjectId(UUID id){
        this.projectId = id;
    }

    public String getProjectName(){
        return projectName;
    }

    public void setProjectName(String name){
        this.projectName = name;
    }

    public LocalDate getProjectDeadline(){
        return projectDeadline;
    }

    public void setProjectDeadline(LocalDate projectDeadline){
        this.projectDeadline = projectDeadline;
    }

    public ProjectStatus getProjectStatus(){
        return status;
    }

    public void setProjectStatus(ProjectStatus status){
        this.status = status;
    }

    public ProjectPeriod getProjectPeriod (){
        return period;
    }

    public void setProjectPeriod(ProjectPeriod period){
        this.period = period;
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
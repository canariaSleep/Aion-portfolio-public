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
public class Task{

    @Id
    @GeneratedValue
    @Column(name = "task_id")
    private UUID taskId;

    @Column(nullable = false, length = 500)
    private String taskName;


    @Enumerated(EnumType.STRING)
    private TaskStatus status;

    @ManyToOne
    @JoinColumn(name="project_id",referencedColumnName = "project_id")
    private Project project;

    private String instruction;
    private Integer priority;

    private LocalDate taskDeadline;

    @ManyToOne
    @JoinColumn(name="user_id",referencedColumnName="user_id")
    private User user;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private LocalDateTime deletedAt;

    public UUID getTaskId(){
        return taskId;
    }

    public void setTaskId(UUID id){
        this.taskId = id;
    }

    public String getTaskName(){
        return taskName;
    }

    public void setTaskName(String name){
        this.taskName = name;
    }

    public LocalDate getTaskDeadline(){
        return taskDeadline;
    }

    public void setTaskDeadline(LocalDate taskDeadline){
        this.taskDeadline = taskDeadline;
    }

    public TaskStatus getTaskStatus(){
        return status;
    }

    public void setTaskStatus(TaskStatus status){
        this.status = status;
    }


    public String getInstruction (){
        return instruction;
    }

    public void setInstruction(String instruction){
        this.instruction = instruction;
    }

    public Integer getPriority (){
        return priority;
    }

    public void setPriority(Integer priority){
        this.priority = priority;
    }

    public User getUser(){
        return user;
    }

    public void setUser(User user){
        this.user = user;
    }

    public Project getProject(){
        return project;
    }

    public void setProject(Project project){
        this.project = project;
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
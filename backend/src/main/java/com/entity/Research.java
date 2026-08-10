package com.aion.backend.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Column;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.JoinColumn;

import java.util.UUID;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
public class Research{

    @Id
    @GeneratedValue
    @Column(name = "research_id")
    private UUID researchId;

    @Column(nullable = false, length = 500)
    private String researchName;


    @ManyToOne
    @JoinColumn(name="project_id",referencedColumnName = "project_id")
    private Project project;

    private String hypothesis;


    private LocalDate startDate;
    private LocalDate deadlineDate;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private LocalDateTime deletedAt;

    public UUID getResearchId(){
        return researchId;
    }

    public void setResearchId(UUID id){
        this.researchId = id;
    }

    public String getResearchName(){
        return researchName;
    }

    public void setResearchName(String name){
        this.researchName = name;
    }

    public LocalDate getStartDate(){
        return startDate;
    }

    public void setStartDate(LocalDate startDate){
        this.startDate = startDate;
    }

    public LocalDate getDeadlineDate(){
        return deadlineDate;
    }

    public void setDeadlineDate(LocalDate deadlineDate){
        this.deadlineDate = deadlineDate;
    }

    public String getHypothesis (){
        return hypothesis;
    }

    public void setHypothesis(String hypothesis){
        this.hypothesis = hypothesis;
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
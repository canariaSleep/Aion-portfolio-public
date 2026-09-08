package com.aion.backend.dto;

import com.aion.backend.entity.GoalStatus;
import com.aion.backend.entity.GoalType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;


public class GoalUpdateRequest{

    @NotBlank(message = "You need GoalName.")
    @Size(max = 500, message = "Please enter a goal name of 500 characters or fewer.")
    private String goalName;
    private LocalDate goalDeadline;

    @NotNull(message = "You need Goaltype.")
    private GoalType type;

    @NotNull(message = "You need GoalStatus.")
    private GoalStatus status;

    public GoalUpdateRequest(){
    }

    public String getGoalName(){
        return goalName;
    }

    public void setGoalName(String goalName){
        this.goalName = goalName; 
    }

    public LocalDate getGoalDeadline(){
        return goalDeadline;
    }

    public void setGoalDeadline(LocalDate goalDeadline){
        this.goalDeadline = goalDeadline;
    }

    public GoalType getType(){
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

}
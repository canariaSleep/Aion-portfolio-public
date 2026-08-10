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
public class FavoriteActivity{

    @Id
    @GeneratedValue
    private UUID favoriteActivityId;

    @Column(nullable = false, length = 500)
    private String name;

    @Enumerated(EnumType.STRING)
    private ActivityType type;
    
    @ManyToOne
    @JoinColumn(name="idol_id",referencedColumnName = "idol_id")
    private Idol idol;

    private LocalDateTime actDate;

    private String location;

    private Integer cost;
    private String memo;

    @ManyToOne
    @JoinColumn(name="user_id",referencedColumnName="user_id")
    private User user;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private LocalDateTime deletedAt;

    public UUID getFavoriteActivityId(){
        return favoriteActivityId;
    }

    public void setFavoriteActivityId(UUID id){
        this.favoriteActivityId = id;
    }

    public String getName(){
        return name;
    }

    public void setName(String name){
        this.name = name;
    }

    public ActivityType getType(){
        return type;
    }

    public void setType(ActivityType type){
        this.type = type;
    }

    public LocalDateTime getDeletedAt(){
        return deletedAt;
    }

    public void setDeletedAt(LocalDateTime time){
        this.deletedAt = time;
    }
    
    public Idol getIdol(){
        return idol;
    }

    public void setIdol(Idol idol){
        this.idol = idol;
    }

    public LocalDateTime getActDate(){
        return actDate;
    }

    public void setActDate(LocalDateTime actDate){
        this.actDate = actDate;
    }

    public String getLocation (){
        return location;
    }

    public void setLocation(String location){
        this.location = location;
    }

    public Integer getCost(){
        return cost;
    }

    public void setCost(Integer cost){
        this.cost = cost;
    }

    public String  getMemo(){
        return memo;
    }

    public void setMemo(String memo){
        this.memo = memo;
    }

    public User getUser(){
        return user;
    }
    public void setUser(User user){
        this.user = user;
    }


    public LocalDateTime getUpdatedAt(){
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime time){
        this.updatedAt = time;
    }
}
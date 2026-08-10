package com.aion.backend.entity;

import com.fasterxml.jackson.databind.JsonNode;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Column;
import jakarta.persistence.Enumerated;
import jakarta.persistence.EnumType;


import java.util.UUID;
import java.time.LocalDateTime;

import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;


@Entity
public class AuditLog{

    @Id
    @GeneratedValue
    private UUID auditLogId;

    @Column(nullable = false, length = 500)
    private String tableName;

    private UUID recordId;

    @Enumerated(EnumType.STRING)
    private AuditAction action;

    @JdbcTypeCode(SqlTypes.JSON)
    private JsonNode oldData;
    @JdbcTypeCode(SqlTypes.JSON)
    private JsonNode newData;

    private LocalDateTime createdAt;

    public UUID getAuditLogId(){
        return auditLogId;
    }

    public void setAuditLogId(UUID id){
        this.auditLogId = id;
    }

    public String getTableName(){
        return tableName;
    }

    public void setTableName(String name){
        this.tableName = name;
    }

    public UUID getRecordId(){
        return recordId;
    }

    public void setRecordId(UUID recordId){
        this.recordId = recordId;
    }

    public AuditAction getAction(){
        return action;
    }

    public void setAction(AuditAction action){
        this.action = action;
    }
    
    public JsonNode getOldData(){
        return oldData;
    }

    public void setOldData(JsonNode oldData){
        this.oldData = oldData;
    }

    public JsonNode getNewData(){
        return newData;
    }

    public void setNewData(JsonNode newData){
        this.newData = newData;
    }

    public LocalDateTime getCreatedAt(){
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime time){
        this.createdAt = time;
    }
}
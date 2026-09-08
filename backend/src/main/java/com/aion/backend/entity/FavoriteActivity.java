package com.aion.backend.entity;

import jakarta.persistence.*;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "favorite_activity")
public class FavoriteActivity extends BaseEntity {

    @Id
    @GeneratedValue
    @Column(name = "favorite_activity_id")
    private UUID favoriteActivityId;

    @Column(nullable = false, length = 500)
    private String name;

    @Enumerated(EnumType.STRING)
    @JdbcTypeCode(SqlTypes.NAMED_ENUM)
    private ActivityType type;

    @ManyToOne
    @JoinColumn(name = "idol_id", referencedColumnName = "idol_id")
    private Idol idol;

    @Column(name = "act_date")
    private LocalDateTime actDate;

    private String location;
    private Integer cost;
    private String memo;

    @ManyToOne
    @JoinColumn(name = "user_id", referencedColumnName = "user_id")
    private User user;

    public UUID getFavoriteActivityId() { return favoriteActivityId; }
    public void setFavoriteActivityId(UUID favoriteActivityId) { this.favoriteActivityId = favoriteActivityId; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public ActivityType getType() { return type; }
    public void setType(ActivityType type) { this.type = type; }

    public Idol getIdol() { return idol; }
    public void setIdol(Idol idol) { this.idol = idol; }

    public LocalDateTime getActDate() { return actDate; }
    public void setActDate(LocalDateTime actDate) { this.actDate = actDate; }

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public Integer getCost() { return cost; }
    public void setCost(Integer cost) { this.cost = cost; }

    public String getMemo() { return memo; }
    public void setMemo(String memo) { this.memo = memo; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
}
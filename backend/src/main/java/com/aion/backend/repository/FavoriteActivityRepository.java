package com.aion.backend.repository;

import com.aion.backend.entity.FavoriteActivity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface FavoriteActivityRepository extends JpaRepository<FavoriteActivity, UUID> {

    List<FavoriteActivity> findByDeletedAtIsNull();

    Optional<FavoriteActivity> findByFavoriteActivityIdAndDeletedAtIsNull(UUID favoriteActivityId);
}
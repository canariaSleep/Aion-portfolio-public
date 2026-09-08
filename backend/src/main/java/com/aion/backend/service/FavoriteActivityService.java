package com.aion.backend.service;

import com.aion.backend.dto.FavoriteActivityCreateRequest;
import com.aion.backend.dto.FavoriteActivityResponse;
import com.aion.backend.dto.FavoriteActivityUpdateRequest;
import com.aion.backend.entity.FavoriteActivity;
import com.aion.backend.entity.Idol;
import com.aion.backend.entity.User;
import com.aion.backend.repository.FavoriteActivityRepository;
import com.aion.backend.repository.IdolRepository;
import com.aion.backend.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
@Transactional(readOnly = true)
public class FavoriteActivityService {

    private final FavoriteActivityRepository favoriteActivityRepository;
    private final IdolRepository idolRepository;
    private final UserRepository userRepository;

    public FavoriteActivityService(
            FavoriteActivityRepository favoriteActivityRepository,
            IdolRepository idolRepository,
            UserRepository userRepository
    ) {
        this.favoriteActivityRepository = favoriteActivityRepository;
        this.idolRepository = idolRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public FavoriteActivityResponse createActivity(FavoriteActivityCreateRequest request) {
        FavoriteActivity activity = new FavoriteActivity();
        activity.setName(request.getName());
        activity.setType(request.getType());
        activity.setActDate(request.getActDate());
        activity.setLocation(request.getLocation());
        activity.setCost(request.getCost());
        activity.setMemo(request.getMemo());

        if (request.getIdolId() != null) {
            Idol idol = idolRepository.findById(request.getIdolId())
                    .orElseThrow(() -> new RuntimeException("Idol not found with id: " + request.getIdolId()));
            activity.setIdol(idol);
        }

        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found with id: " + request.getUserId()));
        activity.setUser(user);

        FavoriteActivity saved = favoriteActivityRepository.save(activity);
        return FavoriteActivityResponse.from(saved);
    }

    public List<FavoriteActivityResponse> getActivities() {
        return favoriteActivityRepository.findByDeletedAtIsNull().stream()
                .map(FavoriteActivityResponse::from)
                .toList();
    }

    public FavoriteActivityResponse getActivityById(UUID activityId) {
        FavoriteActivity activity = favoriteActivityRepository.findByFavoriteActivityIdAndDeletedAtIsNull(activityId)
                .orElseThrow(() -> new RuntimeException("Activity not found with id: " + activityId));
        return FavoriteActivityResponse.from(activity);
    }

    @Transactional
    public FavoriteActivityResponse updateActivity(UUID activityId, FavoriteActivityUpdateRequest request) {
        FavoriteActivity activity = favoriteActivityRepository.findByFavoriteActivityIdAndDeletedAtIsNull(activityId)
                .orElseThrow(() -> new RuntimeException("Activity not found with id: " + activityId));

        activity.setName(request.getName());
        activity.setType(request.getType());
        activity.setActDate(request.getActDate());
        activity.setLocation(request.getLocation());
        activity.setCost(request.getCost());
        activity.setMemo(request.getMemo());

        if (request.getIdolId() != null) {
            Idol idol = idolRepository.findById(request.getIdolId())
                    .orElseThrow(() -> new RuntimeException("Idol not found with id: " + request.getIdolId()));
            activity.setIdol(idol);
        } else {
            activity.setIdol(null);
        }

        FavoriteActivity updated = favoriteActivityRepository.save(activity);
        return FavoriteActivityResponse.from(updated);
    }

    @Transactional
    public void deleteActivity(UUID activityId) {
        FavoriteActivity activity = favoriteActivityRepository.findByFavoriteActivityIdAndDeletedAtIsNull(activityId)
                .orElseThrow(() -> new RuntimeException("Activity not found with id: " + activityId));
        activity.setDeletedAt(LocalDateTime.now());
        favoriteActivityRepository.save(activity);
    }
}
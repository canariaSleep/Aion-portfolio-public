package com.aion.backend.controller;

import com.aion.backend.dto.FavoriteActivityCreateRequest;
import com.aion.backend.dto.FavoriteActivityResponse;
import com.aion.backend.dto.FavoriteActivityUpdateRequest;
import com.aion.backend.service.FavoriteActivityService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/favorite-activities")
public class FavoriteActivityController {

    private final FavoriteActivityService favoriteActivityService;

    public FavoriteActivityController(FavoriteActivityService favoriteActivityService) {
        this.favoriteActivityService = favoriteActivityService;
    }

    @PostMapping
    public ResponseEntity<FavoriteActivityResponse> createActivity(@Valid @RequestBody FavoriteActivityCreateRequest request) {
        FavoriteActivityResponse response = favoriteActivityService.createActivity(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping
    public ResponseEntity<List<FavoriteActivityResponse>> getActivities() {
        return ResponseEntity.ok(favoriteActivityService.getActivities());
    }

    @GetMapping("/{activityId}")
    public ResponseEntity<FavoriteActivityResponse> getActivityById(@PathVariable UUID activityId) {
        return ResponseEntity.ok(favoriteActivityService.getActivityById(activityId));
    }

    @PutMapping("/{activityId}")
    public ResponseEntity<FavoriteActivityResponse> updateActivity(
            @PathVariable UUID activityId,
            @Valid @RequestBody FavoriteActivityUpdateRequest request
    ) {
        return ResponseEntity.ok(favoriteActivityService.updateActivity(activityId, request));
    }

    @DeleteMapping("/{activityId}")
    public ResponseEntity<Void> deleteActivity(@PathVariable UUID activityId) {
        favoriteActivityService.deleteActivity(activityId);
        return ResponseEntity.noContent().build();
    }
}
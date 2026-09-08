package com.aion.backend.controller;

import com.aion.backend.dto.ResearchCreateRequest;
import com.aion.backend.dto.ResearchResponse;
import com.aion.backend.dto.ResearchUpdateRequest;
import com.aion.backend.service.ResearchService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/researches")
public class ResearchController {

    private final ResearchService researchService;

    public ResearchController(ResearchService researchService) {
        this.researchService = researchService;
    }

    @PostMapping
    public ResponseEntity<ResearchResponse> createResearch(@Valid @RequestBody ResearchCreateRequest request) {
        ResearchResponse response = researchService.createResearch(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping
    public ResponseEntity<List<ResearchResponse>> getResearches() {
        return ResponseEntity.ok(researchService.getResearches());
    }

    @GetMapping("/{researchId}")
    public ResponseEntity<ResearchResponse> getResearchById(@PathVariable UUID researchId) {
        return ResponseEntity.ok(researchService.getResearchById(researchId));
    }

    @PutMapping("/{researchId}")
    public ResponseEntity<ResearchResponse> updateResearch(
            @PathVariable UUID researchId,
            @Valid @RequestBody ResearchUpdateRequest request
    ) {
        return ResponseEntity.ok(researchService.updateResearch(researchId, request));
    }

    @DeleteMapping("/{researchId}")
    public ResponseEntity<Void> deleteResearch(@PathVariable UUID researchId) {
        researchService.deleteResearch(researchId);
        return ResponseEntity.noContent().build();
    }
}
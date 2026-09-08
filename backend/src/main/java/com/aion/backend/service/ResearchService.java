package com.aion.backend.service;

import com.aion.backend.dto.ResearchCreateRequest;
import com.aion.backend.dto.ResearchResponse;
import com.aion.backend.dto.ResearchUpdateRequest;
import com.aion.backend.entity.Project;
import com.aion.backend.entity.Research;
import com.aion.backend.repository.ProjectRepository;
import com.aion.backend.repository.ResearchRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
@Transactional(readOnly = true)
public class ResearchService {

    private final ResearchRepository researchRepository;
    private final ProjectRepository projectRepository;

    public ResearchService(ResearchRepository researchRepository, ProjectRepository projectRepository) {
        this.researchRepository = researchRepository;
        this.projectRepository = projectRepository;
    }

    @Transactional
    public ResearchResponse createResearch(ResearchCreateRequest request) {
        Research research = new Research();
        research.setResearchName(request.getResearchName());
        research.setHypothesis(request.getHypothesis());
        research.setStartDate(request.getStartDate());
        research.setDeadlineDate(request.getDeadlineDate());

        if (request.getProjectId() != null) {
            Project project = projectRepository.findById(request.getProjectId())
                    .orElseThrow(() -> new RuntimeException("Project not found with id: " + request.getProjectId()));
            research.setProject(project);
        }

        Research saved = researchRepository.save(research);
        return ResearchResponse.from(saved);
    }

    public List<ResearchResponse> getResearches() {
        return researchRepository.findByDeletedAtIsNull().stream()
                .map(ResearchResponse::from)
                .toList();
    }

    public ResearchResponse getResearchById(UUID researchId) {
        Research research = researchRepository.findByResearchIdAndDeletedAtIsNull(researchId)
                .orElseThrow(() -> new RuntimeException("Research not found with id: " + researchId));
        return ResearchResponse.from(research);
    }

    @Transactional
    public ResearchResponse updateResearch(UUID researchId, ResearchUpdateRequest request) {
        Research research = researchRepository.findByResearchIdAndDeletedAtIsNull(researchId)
                .orElseThrow(() -> new RuntimeException("Research not found with id: " + researchId));

        research.setResearchName(request.getResearchName());
        research.setHypothesis(request.getHypothesis());
        research.setStartDate(request.getStartDate());
        research.setDeadlineDate(request.getDeadlineDate());

        if (request.getProjectId() != null) {
            Project project = projectRepository.findById(request.getProjectId())
                    .orElseThrow(() -> new RuntimeException("Project not found with id: " + request.getProjectId()));
            research.setProject(project);
        } else {
            research.setProject(null);
        }

        Research updated = researchRepository.save(research);
        return ResearchResponse.from(updated);
    }

    @Transactional
    public void deleteResearch(UUID researchId) {
        Research research = researchRepository.findByResearchIdAndDeletedAtIsNull(researchId)
                .orElseThrow(() -> new RuntimeException("Research not found with id: " + researchId));
        research.setDeletedAt(LocalDateTime.now());
        researchRepository.save(research);
    }
}
package com.aion.backend.repository;

import com.aion.backend.entity.Research;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface ResearchRepository extends JpaRepository<Research, UUID> {

    List<Research> findByDeletedAtIsNull();

    Optional<Research> findByResearchIdAndDeletedAtIsNull(UUID researchId);
}
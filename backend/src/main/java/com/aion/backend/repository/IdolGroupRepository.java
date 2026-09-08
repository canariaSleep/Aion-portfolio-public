package com.aion.backend.repository;

import com.aion.backend.entity.IdolGroup;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface IdolGroupRepository extends JpaRepository<IdolGroup, UUID> {

    List<IdolGroup> findByDeletedAtIsNull();

    Optional<IdolGroup> findByGroupIdAndDeletedAtIsNull(UUID groupId);
}
package com.aion.backend.repository;

import com.aion.backend.entity.IdolGroupMembership;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.aion.backend.entity.Idol;

import java.util.UUID;

@Repository
public interface IdolGroupMembershipRepository extends JpaRepository<IdolGroupMembership, UUID> {
    void deleteByIdol(Idol idol);
}
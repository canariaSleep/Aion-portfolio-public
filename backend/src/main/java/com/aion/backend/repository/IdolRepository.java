package com.aion.backend.repository;

import com.aion.backend.entity.Idol;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;
import java.util.List;
import java.util.Optional;

public interface IdolRepository extends JpaRepository<Idol,UUID>{

    List<Idol> findByDeletedAtIsNull();

    Optional<Idol> findByIdolIdAndDeletedAtIsNull(UUID idolId);

}
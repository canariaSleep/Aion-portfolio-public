package com.aion.backend.service;

import com.aion.backend.dto.IdolCreateRequest;
import com.aion.backend.entity.Idol;
import com.aion.backend.entity.IdolGroup;
import com.aion.backend.entity.IdolGroupMembership;
import com.aion.backend.repository.IdolGroupMembershipRepository;
import com.aion.backend.repository.IdolGroupRepository;
import com.aion.backend.repository.IdolRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.aion.backend.dto.IdolResponseDto;
import java.util.stream.Collectors;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Service
public class IdolService {

    private final IdolRepository idolRepository;
    private final IdolGroupRepository idolGroupRepository;
    private final IdolGroupMembershipRepository membershipRepository;

    public IdolService(
            IdolRepository idolRepository,
            IdolGroupRepository idolGroupRepository,
            IdolGroupMembershipRepository membershipRepository
    ) {
        this.idolRepository = idolRepository;
        this.idolGroupRepository = idolGroupRepository;
        this.membershipRepository = membershipRepository;
    }

    @Transactional
    public Idol createIdol(IdolCreateRequest request) {

        Idol idol = new Idol();
        idol.setIdolName(request.getIdolName());
        idol.setMemberColor(request.getMemberColor());
        idol.setBirthDate(request.getBirthDate());
        idol.setDebutDate(request.getDebutDate());
        idol.setBirthplace(request.getBirthplace());
        idol.setImageUrl(request.getImageUrl());
        idol.setSnsAccount(request.getSnsAccount());
        idol.setBirthTime(request.getBirthTime());

        Idol savedIdol = idolRepository.save(idol);

        if (request.getGroupIds() != null && !request.getGroupIds().isEmpty()) {
            for (UUID groupId : request.getGroupIds()) {
                IdolGroup group = idolGroupRepository.findById(groupId)
                    .orElseThrow(() -> new IllegalArgumentException("指定されたグループが存在しません: " + groupId));

                IdolGroupMembership membership = new IdolGroupMembership();
                membership.setIdol(savedIdol);
                membership.setGroup(group);
                membership.setJoinedAt(LocalDate.now());

                membershipRepository.save(membership);
            }
        }

        return savedIdol; 
    }
    @Transactional
    public Idol updateIdol(UUID idolId, IdolCreateRequest request) {
        
        Idol idol = idolRepository.findById(idolId)
                .orElseThrow(() -> new IllegalArgumentException("指定されたアイドルが存在しません: " + idolId));

       
        idol.setIdolName(request.getIdolName());
        idol.setMemberColor(request.getMemberColor());
        idol.setBirthDate(request.getBirthDate());
        idol.setDebutDate(request.getDebutDate());
        idol.setBirthTime(request.getBirthTime());
        idol.setBirthplace(request.getBirthplace());
        idol.setImageUrl(request.getImageUrl());
        idol.setSnsAccount(request.getSnsAccount());

        Idol updatedIdol = idolRepository.save(idol);

        membershipRepository.deleteByIdol(updatedIdol);

      
        if (request.getGroupIds() != null && !request.getGroupIds().isEmpty()) {
            for (UUID groupId : request.getGroupIds()) {
                IdolGroup group = idolGroupRepository.findById(groupId)
                        .orElseThrow(() -> new IllegalArgumentException("指定されたグループが存在しません: " + groupId));

                IdolGroupMembership membership = new IdolGroupMembership();
                membership.setIdol(updatedIdol);
                membership.setGroup(group);
                membership.setJoinedAt(LocalDate.now());

                membershipRepository.save(membership);
            }
        }

        return updatedIdol;
    }
    @Transactional(readOnly = true)
    public List<IdolResponseDto> getAllIdols() {
        List<Idol> idols = idolRepository.findAll();

        return idols.stream().map(idol -> {
            IdolResponseDto dto = new IdolResponseDto();
            dto.setIdolId(idol.getIdolId());
            dto.setIdolName(idol.getIdolName());
            dto.setMemberColor(idol.getMemberColor());
            dto.setBirthDate(idol.getBirthDate());
            dto.setBirthTime(idol.getBirthTime());
            dto.setBirthplace(idol.getBirthplace());
            dto.setDebutDate(idol.getDebutDate());
            dto.setImageUrl(idol.getImageUrl());
            dto.setSnsAccount(idol.getSnsAccount());

            if (idol.getGroupMemberships() != null) {
                List<IdolResponseDto.GroupDto> groupDtos = idol.getGroupMemberships().stream()
                        .filter(m -> m.getGroup() != null)
                        .map(m -> new IdolResponseDto.GroupDto(
                                m.getGroup().getGroupName(),
                                m.getGroup().getGroupId()
                        ))
                        .collect(Collectors.toList());
                dto.setGroupMemberships(groupDtos);
            }

            return dto;
        }).collect(Collectors.toList());
    }

    @Transactional
    public void deleteIdol(UUID idolId) {
        if (!idolRepository.existsById(idolId)) {
            throw new IllegalArgumentException("指定されたアイドルが存在しません: " + idolId);
        }
        idolRepository.deleteById(idolId);
    }
}
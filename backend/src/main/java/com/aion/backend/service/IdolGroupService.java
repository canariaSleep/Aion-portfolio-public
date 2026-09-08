package com.aion.backend.service;

import com.aion.backend.entity.IdolGroup;
import com.aion.backend.dto.IdolGroupResponseDto;
import java.util.stream.Collectors;
import com.aion.backend.repository.IdolGroupRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
public class IdolGroupService {

    private final IdolGroupRepository idolGroupRepository;

    public IdolGroupService(IdolGroupRepository idolGroupRepository) {
        this.idolGroupRepository = idolGroupRepository;
    }

   @Transactional(readOnly = true)
    public List<IdolGroupResponseDto> getAllGroups() {
        return idolGroupRepository.findAll().stream()
                .map(group -> new IdolGroupResponseDto(group.getGroupId(), group.getGroupName()))
                .collect(Collectors.toList());
    }

    @Transactional
    public IdolGroup createGroup(String groupName) {
        IdolGroup group = new IdolGroup();
        group.setGroupName(groupName);
        return idolGroupRepository.save(group);
    }
}
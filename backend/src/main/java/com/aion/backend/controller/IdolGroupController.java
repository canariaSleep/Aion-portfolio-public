package com.aion.backend.controller;

import com.aion.backend.entity.IdolGroup;
import com.aion.backend.service.IdolGroupService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.aion.backend.dto.IdolGroupResponseDto;

import java.net.URI;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/groups")
@CrossOrigin(origins = "http://localhost:3000")
public class IdolGroupController {

    private final IdolGroupService idolGroupService;

    public IdolGroupController(IdolGroupService idolGroupService) {
        this.idolGroupService = idolGroupService;
    }


    @GetMapping
    public ResponseEntity<List<IdolGroupResponseDto>> getAllGroups() {
        return ResponseEntity.ok(idolGroupService.getAllGroups());
    }


    @PostMapping
    public ResponseEntity<IdolGroup> createGroup(@RequestBody Map<String, String> request) {
        String groupName = request.get("groupName");
        if (groupName == null || groupName.trim().isEmpty()) {
            return ResponseEntity.badRequest().build();
        }
        IdolGroup createdGroup = idolGroupService.createGroup(groupName);
        URI location = URI.create("/api/groups/" + createdGroup.getGroupId());
        return ResponseEntity.created(location).body(createdGroup);
    }
}
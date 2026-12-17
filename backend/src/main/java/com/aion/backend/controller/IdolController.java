package com.aion.backend.controller;

import com.aion.backend.dto.IdolCreateRequest;
import com.aion.backend.entity.Idol;
import com.aion.backend.service.IdolService;
import com.aion.backend.dto.IdolResponseDto;

import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import java.util.UUID;
import java.net.URI;
import java.util.List;


@RestController
@RequestMapping("/api/idols")
@CrossOrigin(origins = "http://localhost:3000") 
public class IdolController {

    private final IdolService idolService;

    public IdolController(IdolService idolService) {
        this.idolService = idolService;
    }

    @PostMapping
    public ResponseEntity<Idol> createIdol(@Valid @RequestBody IdolCreateRequest request) {
        Idol createdIdol = idolService.createIdol(request);
        URI location = URI.create("/api/idols/" + createdIdol.getIdolId());
        return ResponseEntity.created(location).body(createdIdol);
    }
    @PutMapping("/{idolId}")
    public ResponseEntity<Idol> updateIdol( 
            @PathVariable UUID idolId,
            @Valid @RequestBody IdolCreateRequest request
    ) {
        Idol updatedIdol = idolService.updateIdol(idolId, request);
        return ResponseEntity.ok(updatedIdol);
    }
    @GetMapping
    public ResponseEntity<List<IdolResponseDto>> getAllIdols() {
        return ResponseEntity.ok(idolService.getAllIdols());
    }

    @DeleteMapping("/{idolId}")
    public ResponseEntity<Void> deleteIdol(@PathVariable UUID idolId) {
        idolService.deleteIdol(idolId);
        return ResponseEntity.noContent().build(); // 204 No Content を返す
    }
}
package com.propview.controller;

import com.propview.dto.Dtos;
import com.propview.model.*;
import com.propview.repository.SavedPropertyRepository;
import com.propview.service.*;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.util.List;

// ─── Property Controller ──────────────────────────────────────────────────────
@RestController @RequestMapping("/api/properties")
@RequiredArgsConstructor @Tag(name = "Properties")
@CrossOrigin(origins = "${app.cors.allowed-origins}")
class PropertyController {
    private final PropertyService propertyService;

    @GetMapping
    @Operation(summary = "Search/filter properties")
    public ResponseEntity<Dtos.ApiResponse<Dtos.PagedResponse<Property>>> search(
            @RequestParam(required=false) String location,
            @RequestParam(required=false) Property.ListingType listingType,
            @RequestParam(required=false) Property.PropertyType propertyType,
            @RequestParam(required=false) Integer minBedrooms,
            @RequestParam(required=false) Integer maxBedrooms,
            @RequestParam(required=false) java.math.BigDecimal minPrice,
            @RequestParam(required=false) java.math.BigDecimal maxPrice,
            @RequestParam(required=false) java.math.BigDecimal minRent,
            @RequestParam(required=false) java.math.BigDecimal maxRent,
            @RequestParam(required=false) Boolean garden,
            @RequestParam(required=false) Boolean parking,
            @RequestParam(required=false) Boolean petsAllowed,
            @RequestParam(required=false) String q,
            @RequestParam(defaultValue="0") int page,
            @RequestParam(defaultValue="12") int size,
            @RequestParam(defaultValue="listedAt") String sortBy,
            @RequestParam(defaultValue="desc") String sortDir) {

        var req = Dtos.PropertySearchRequest.builder()
            .location(location).listingType(listingType).propertyType(propertyType)
            .minBedrooms(minBedrooms).maxBedrooms(maxBedrooms)
            .minPrice(minPrice).maxPrice(maxPrice).minRent(minRent).maxRent(maxRent)
            .garden(garden).parking(parking).petsAllowed(petsAllowed)
            .q(q).page(page).size(size).sortBy(sortBy).sortDir(sortDir)
            .build();

        return ResponseEntity.ok(Dtos.ApiResponse.success(propertyService.searchProperties(req), "Properties retrieved"));
    }

    @GetMapping("/featured")
    public ResponseEntity<Dtos.ApiResponse<List<Property>>> featured() {
        return ResponseEntity.ok(Dtos.ApiResponse.success(propertyService.getFeaturedProperties(), "Featured properties"));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Dtos.ApiResponse<Property>> getById(@PathVariable String id) {
        return propertyService.getById(id)
            .map(p -> ResponseEntity.ok(Dtos.ApiResponse.success(p, "Found")))
            .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/slug/{slug}")
    public ResponseEntity<Dtos.ApiResponse<Property>> getBySlug(@PathVariable String slug) {
        return propertyService.getBySlug(slug)
            .map(p -> ResponseEntity.ok(Dtos.ApiResponse.success(p, "Found")))
            .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/agent/{agentId}")
    public ResponseEntity<Dtos.ApiResponse<Dtos.PagedResponse<Property>>> byAgent(
            @PathVariable String agentId,
            @RequestParam(defaultValue="0") int page,
            @RequestParam(defaultValue="12") int size) {
        return ResponseEntity.ok(Dtos.ApiResponse.success(propertyService.getByAgent(agentId, page, size), "Agent properties"));
    }

    @PostMapping
    public ResponseEntity<Dtos.ApiResponse<Property>> create(@RequestBody Property property) {
        return ResponseEntity.ok(Dtos.ApiResponse.success(propertyService.create(property), "Property created"));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Dtos.ApiResponse<Property>> update(@PathVariable String id, @RequestBody Property property) {
        return ResponseEntity.ok(Dtos.ApiResponse.success(propertyService.update(id, property), "Property updated"));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Dtos.ApiResponse<Void>> delete(@PathVariable String id) {
        propertyService.delete(id);
        return ResponseEntity.ok(Dtos.ApiResponse.success(null, "Property deleted"));
    }
}

// ─── Agent Controller ─────────────────────────────────────────────────────────
@RestController @RequestMapping("/api/agents")
@RequiredArgsConstructor @Tag(name = "Agents")
@CrossOrigin(origins = "${app.cors.allowed-origins}")
class AgentController {
    private final AgentService agentService;

    @GetMapping public ResponseEntity<Dtos.ApiResponse<List<Agent>>> getAll() {
        return ResponseEntity.ok(Dtos.ApiResponse.success(agentService.getAll(), "Agents retrieved"));
    }
    @GetMapping("/featured") public ResponseEntity<Dtos.ApiResponse<List<Agent>>> getFeatured() {
        return ResponseEntity.ok(Dtos.ApiResponse.success(agentService.getFeatured(), "Featured agents"));
    }
    @GetMapping("/{id}") public ResponseEntity<Dtos.ApiResponse<Agent>> getById(@PathVariable String id) {
        return agentService.getById(id).map(a -> ResponseEntity.ok(Dtos.ApiResponse.success(a, "Found")))
            .orElse(ResponseEntity.notFound().build());
    }
    @GetMapping("/slug/{slug}") public ResponseEntity<Dtos.ApiResponse<Agent>> getBySlug(@PathVariable String slug) {
        return agentService.getBySlug(slug).map(a -> ResponseEntity.ok(Dtos.ApiResponse.success(a, "Found")))
            .orElse(ResponseEntity.notFound().build());
    }
    @PostMapping public ResponseEntity<Dtos.ApiResponse<Agent>> create(@RequestBody Agent agent) {
        return ResponseEntity.ok(Dtos.ApiResponse.success(agentService.create(agent), "Agent created"));
    }
    @PutMapping("/{id}") public ResponseEntity<Dtos.ApiResponse<Agent>> update(@PathVariable String id, @RequestBody Agent agent) {
        return ResponseEntity.ok(Dtos.ApiResponse.success(agentService.update(id, agent), "Agent updated"));
    }
    @DeleteMapping("/{id}") public ResponseEntity<Dtos.ApiResponse<Void>> delete(@PathVariable String id) {
        agentService.delete(id);
        return ResponseEntity.ok(Dtos.ApiResponse.success(null, "Agent deleted"));
    }
}

// ─── Enquiry Controller ───────────────────────────────────────────────────────
@RestController @RequestMapping("/api/enquiries")
@RequiredArgsConstructor @Tag(name = "Enquiries")
@CrossOrigin(origins = "${app.cors.allowed-origins}")
class EnquiryController {
    private final EnquiryService enquiryService;

    @PostMapping public ResponseEntity<Dtos.ApiResponse<Enquiry>> submit(
            @Valid @RequestBody Dtos.EnquiryRequest req, HttpServletRequest http) {
        String ip = http.getHeader("X-Forwarded-For") != null
            ? http.getHeader("X-Forwarded-For").split(",")[0]
            : http.getRemoteAddr();
        return ResponseEntity.ok(Dtos.ApiResponse.success(enquiryService.create(req, ip), "Enquiry submitted"));
    }

    @GetMapping public ResponseEntity<Dtos.ApiResponse<Page<Enquiry>>> getAll(
            @RequestParam(defaultValue="0") int page, @RequestParam(defaultValue="20") int size) {
        return ResponseEntity.ok(Dtos.ApiResponse.success(enquiryService.getAll(page, size), "Enquiries retrieved"));
    }

    @GetMapping("/{id}") public ResponseEntity<Dtos.ApiResponse<Enquiry>> getById(@PathVariable String id) {
        return enquiryService.getById(id).map(e -> ResponseEntity.ok(Dtos.ApiResponse.success(e, "Found")))
            .orElse(ResponseEntity.notFound().build());
    }

    @PatchMapping("/{id}/status") public ResponseEntity<Dtos.ApiResponse<Enquiry>> updateStatus(
            @PathVariable String id, @RequestParam Enquiry.EnquiryStatus status) {
        return ResponseEntity.ok(Dtos.ApiResponse.success(enquiryService.updateStatus(id, status), "Status updated"));
    }

    @GetMapping("/property/{propertyId}") public ResponseEntity<Dtos.ApiResponse<List<Enquiry>>> byProperty(@PathVariable String propertyId) {
        return ResponseEntity.ok(Dtos.ApiResponse.success(enquiryService.getByProperty(propertyId), "Enquiries retrieved"));
    }
}

// ─── Saved Properties Controller ──────────────────────────────────────────────
@RestController @RequestMapping("/api/saved")
@RequiredArgsConstructor @Tag(name = "Saved Properties")
@CrossOrigin(origins = "${app.cors.allowed-origins}")
class SavedPropertyController {
    private final SavedPropertyRepository savedRepo;

    @GetMapping("/{sessionId}") public ResponseEntity<Dtos.ApiResponse<List<SavedProperty>>> getSaved(@PathVariable String sessionId) {
        return ResponseEntity.ok(Dtos.ApiResponse.success(savedRepo.findBySessionId(sessionId), "Saved properties"));
    }

    @PostMapping("/toggle") public ResponseEntity<Dtos.ApiResponse<Boolean>> toggle(@RequestBody Dtos.SaveToggleRequest req) {
        boolean exists = savedRepo.existsBySessionIdAndPropertyId(req.getSessionId(), req.getPropertyId());
        if (exists) {
            savedRepo.deleteBySessionIdAndPropertyId(req.getSessionId(), req.getPropertyId());
            return ResponseEntity.ok(Dtos.ApiResponse.success(false, "Removed from saved"));
        } else {
            SavedProperty sp = SavedProperty.builder()
                .sessionId(req.getSessionId()).propertyId(req.getPropertyId())
                .savedAt(LocalDateTime.now()).build();
            savedRepo.save(sp);
            return ResponseEntity.ok(Dtos.ApiResponse.success(true, "Saved"));
        }
    }

    @GetMapping("/check/{sessionId}/{propertyId}") public ResponseEntity<Dtos.ApiResponse<Boolean>> isSaved(
            @PathVariable String sessionId, @PathVariable String propertyId) {
        return ResponseEntity.ok(Dtos.ApiResponse.success(
            savedRepo.existsBySessionIdAndPropertyId(sessionId, propertyId), "Checked"));
    }
}

// ─── Stats Controller ─────────────────────────────────────────────────────────
@RestController @RequestMapping("/api/stats")
@RequiredArgsConstructor @Tag(name = "Stats")
@CrossOrigin(origins = "${app.cors.allowed-origins}")
class StatsController {
    private final com.propview.repository.PropertyRepository propertyRepo;
    private final com.propview.repository.AgentRepository agentRepo;
    private final com.propview.repository.EnquiryRepository enquiryRepo;

    @GetMapping public ResponseEntity<Dtos.ApiResponse<Dtos.StatsResponse>> getStats() {
        var stats = Dtos.StatsResponse.builder()
            .totalForSale(propertyRepo.countByListingTypeAndActiveTrue(Property.ListingType.FOR_SALE))
            .totalToRent(propertyRepo.countByListingTypeAndActiveTrue(Property.ListingType.TO_RENT))
            .totalAgents(agentRepo.countByActiveTrue())
            .totalEnquiries(enquiryRepo.count())
            .newEnquiries(enquiryRepo.countByStatus(Enquiry.EnquiryStatus.NEW))
            .build();
        return ResponseEntity.ok(Dtos.ApiResponse.success(stats, "Stats retrieved"));
    }
}

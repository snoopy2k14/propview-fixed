package com.propview.service;

import com.propview.dto.Dtos;
import com.propview.model.Property;
import com.propview.repository.PropertyRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Slf4j @Service @RequiredArgsConstructor
public class PropertyService {

    private final PropertyRepository propertyRepository;

    public Dtos.PagedResponse<Property> searchProperties(Dtos.PropertySearchRequest req) {
        Sort sort = buildSort(req.getSortBy(), req.getSortDir());
        Pageable pageable = PageRequest.of(
            Math.max(0, req.getPage()),
            req.getSize() > 0 ? req.getSize() : 12,
            sort
        );

        Page<Property> page;
        String loc = req.getLocation();
        boolean hasLocation = loc != null && !loc.isBlank();
        boolean hasQuery = req.getQ() != null && !req.getQ().isBlank();

        if (hasQuery) {
            page = propertyRepository.searchProperties(req.getQ(), pageable);
        } else if (hasLocation && req.getListingType() != null) {
            page = propertyRepository.searchByLocationAndType(req.getListingType(), loc, pageable);
        } else if (hasLocation) {
            page = propertyRepository.searchProperties(loc, pageable);
        } else if (req.getListingType() != null && req.getPropertyType() != null) {
            page = propertyRepository.findByListingTypeAndPropertyTypeAndActiveTrue(
                req.getListingType(), req.getPropertyType(), pageable);
        } else if (req.getListingType() != null) {
            page = propertyRepository.findByListingTypeAndActiveTrue(req.getListingType(), pageable);
        } else if (req.getMinPrice() != null && req.getMaxPrice() != null) {
            page = propertyRepository.findByPriceRange(req.getMinPrice(), req.getMaxPrice(), pageable);
        } else if (req.getMinRent() != null && req.getMaxRent() != null) {
            page = propertyRepository.findByRentRange(req.getMinRent(), req.getMaxRent(), pageable);
        } else {
            page = propertyRepository.findByActiveTrue(pageable);
        }

        return Dtos.PagedResponse.<Property>builder()
            .content(page.getContent())
            .page(page.getNumber())
            .size(page.getSize())
            .totalElements(page.getTotalElements())
            .totalPages(page.getTotalPages())
            .last(page.isLast())
            .build();
    }

    public List<Property> getFeaturedProperties() {
        return propertyRepository.findByFeaturedTrueAndActiveTrue();
    }

    public Optional<Property> getById(String id) {
        return propertyRepository.findById(id).map(this::incrementView);
    }

    public Optional<Property> getBySlug(String slug) {
        return propertyRepository.findBySlug(slug).map(this::incrementView);
    }

    public Property create(Property property) {
        property.setListedAt(LocalDateTime.now());
        property.setUpdatedAt(LocalDateTime.now());
        property.setActive(true);
        property.setViewCount(0);
        property.setSavedCount(0);
        if (property.getCurrency() == null) property.setCurrency("GBP");
        return propertyRepository.save(property);
    }

    public Property update(String id, Property updated) {
        return propertyRepository.findById(id).map(p -> {
            updated.setId(id);
            updated.setUpdatedAt(LocalDateTime.now());
            updated.setViewCount(p.getViewCount());
            updated.setSavedCount(p.getSavedCount());
            updated.setListedAt(p.getListedAt());
            return propertyRepository.save(updated);
        }).orElseThrow(() -> new RuntimeException("Property not found: " + id));
    }

    public void delete(String id) {
        propertyRepository.findById(id).ifPresent(p -> {
            p.setActive(false);
            p.setUpdatedAt(LocalDateTime.now());
            propertyRepository.save(p);
        });
    }

    public Dtos.PagedResponse<Property> getByAgent(String agentId, int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "listedAt"));
        Page<Property> result = propertyRepository.findByAgentIdAndActiveTrue(agentId, pageable);
        return Dtos.PagedResponse.<Property>builder()
            .content(result.getContent()).page(result.getNumber())
            .size(result.getSize()).totalElements(result.getTotalElements())
            .totalPages(result.getTotalPages()).last(result.isLast()).build();
    }

    private Property incrementView(Property p) {
        p.setViewCount(p.getViewCount() != null ? p.getViewCount() + 1 : 1);
        return propertyRepository.save(p);
    }

    private Sort buildSort(String sortBy, String sortDir) {
        String field = (sortBy != null && !sortBy.isBlank()) ? sortBy : "listedAt";
        Sort.Direction dir = "asc".equalsIgnoreCase(sortDir) ? Sort.Direction.ASC : Sort.Direction.DESC;
        return Sort.by(dir, field);
    }
}

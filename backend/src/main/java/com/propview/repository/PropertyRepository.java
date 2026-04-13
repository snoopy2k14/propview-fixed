package com.propview.repository;

import com.propview.model.Property;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import org.springframework.stereotype.Repository;
import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@Repository
public interface PropertyRepository extends MongoRepository<Property, String> {
    Optional<Property> findBySlug(String slug);
    Page<Property> findByActiveTrue(Pageable pageable);
    Page<Property> findByListingTypeAndActiveTrue(Property.ListingType type, Pageable pageable);
    Page<Property> findByListingTypeAndPropertyTypeAndActiveTrue(Property.ListingType lt, Property.PropertyType pt, Pageable pageable);
    List<Property> findByFeaturedTrueAndActiveTrue();
    Page<Property> findByTownContainingIgnoreCaseAndActiveTrue(String town, Pageable pageable);
    Page<Property> findByPostcodeStartingWithAndActiveTrue(String postcode, Pageable pageable);
    Page<Property> findByAgentIdAndActiveTrue(String agentId, Pageable pageable);

    @Query("{ 'active': true, 'listingType': ?0, 'bedrooms': { $gte: ?1 } }")
    Page<Property> findByListingTypeAndMinBedrooms(Property.ListingType type, int minBedrooms, Pageable pageable);

    @Query("{ 'active': true, 'listingType': 'FOR_SALE', 'price': { $gte: ?0, $lte: ?1 } }")
    Page<Property> findByPriceRange(BigDecimal min, BigDecimal max, Pageable pageable);

    @Query("{ 'active': true, 'listingType': 'TO_RENT', 'rentPcm': { $gte: ?0, $lte: ?1 } }")
    Page<Property> findByRentRange(BigDecimal min, BigDecimal max, Pageable pageable);

    @Query("{ 'active': true, $or: [ { 'title': { $regex: ?0, $options: 'i' } }, { 'town': { $regex: ?0, $options: 'i' } }, { 'postcode': { $regex: ?0, $options: 'i' } }, { 'displayAddress': { $regex: ?0, $options: 'i' } }, { 'county': { $regex: ?0, $options: 'i' } } ] }")
    Page<Property> searchProperties(String query, Pageable pageable);

    @Query("{ 'active': true, 'listingType': ?0, $or: [ { 'town': { $regex: ?1, $options: 'i' } }, { 'postcode': { $regex: ?1, $options: 'i' } }, { 'county': { $regex: ?1, $options: 'i' } } ] }")
    Page<Property> searchByLocationAndType(Property.ListingType type, String location, Pageable pageable);

    long countByListingTypeAndActiveTrue(Property.ListingType type);
    long countByActiveTrue();
}

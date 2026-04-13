package com.propview.model;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
@Document(collection = "properties")
public class Property {
    @Id private String id;

    // Core
    private String title;
    private String slug;
    private ListingType listingType;   // FOR_SALE, TO_RENT, SOLD, LET
    private PropertyType propertyType; // DETACHED, SEMI_DETACHED, TERRACED, FLAT, BUNGALOW, LAND, COMMERCIAL, STUDIO
    private PropertyStatus status;     // ACTIVE, UNDER_OFFER, SOLD, LET, WITHDRAWN

    // Pricing
    private BigDecimal price;
    private PriceQualifier priceQualifier; // OFFERS_OVER, GUIDE_PRICE, FIXED_PRICE, FROM, POA
    private BigDecimal rentPcm;        // monthly rent
    private BigDecimal rentPpw;        // per week
    private boolean billsIncluded;
    private String currency;           // GBP default

    // Location
    private String addressLine1;
    private String addressLine2;
    private String town;
    private String county;
    private String postcode;
    private String country;
    private Double latitude;
    private Double longitude;
    private String displayAddress;     // "2 bed flat, Manchester, M1"

    // Property details
    private Integer bedrooms;
    private Integer bathrooms;
    private Integer receptionRooms;
    private Double floorAreaSqFt;
    private Double floorAreaSqM;
    private Integer yearBuilt;
    private Integer floors;
    private String councilTaxBand;
    private EpcRating epcRating;
    private boolean newBuild;
    private boolean retirementHome;
    private boolean sharedOwnership;
    private Double sharedOwnershipPercentage;

    // Descriptions
    private String shortDescription;
    private String fullDescription;
    private String keyFeatures;        // newline-separated

    // Media
    private List<String> imageUrls;
    private String thumbnailUrl;
    private String floorplanUrl;
    private String virtualTourUrl;
    private String brochureUrl;
    private boolean hasVirtualTour;

    // Agent / Landlord
    private String agentId;
    private String agentName;
    private String agentLogoUrl;
    private String agentPhone;
    private String agentEmail;
    private String agentBranch;

    // Features/Tags
    private List<String> features;    // garden, parking, garage, pets, etc.
    private boolean garden;
    private boolean parking;
    private boolean garage;
    private boolean petsAllowed;
    private boolean furnishedType;    // for rentals: FURNISHED, UNFURNISHED, PART_FURNISHED
    private String furnishing;

    // Availability
    private LocalDateTime availableFrom;
    private String minimumTenancy;    // "6 months", "12 months"
    private boolean studentFriendly;

    // Metrics
    private Integer viewCount;
    private Integer savedCount;
    private boolean featured;
    private boolean premiumListing;
    private boolean active;

    private LocalDateTime listedAt;
    private LocalDateTime updatedAt;
    private LocalDateTime soldAt;

    public enum ListingType   { FOR_SALE, TO_RENT, SOLD, LET }
    public enum PropertyType  { DETACHED, SEMI_DETACHED, TERRACED, FLAT, BUNGALOW, LAND, COMMERCIAL, STUDIO, MAISONETTE, COTTAGE, FARM, PARK_HOME }
    public enum PropertyStatus{ ACTIVE, UNDER_OFFER, SOLD, LET, WITHDRAWN }
    public enum PriceQualifier{ OFFERS_OVER, GUIDE_PRICE, FIXED_PRICE, FROM, POA, OFFERS_IN_EXCESS_OF }
    public enum EpcRating     { A, B, C, D, E, F, G }
}

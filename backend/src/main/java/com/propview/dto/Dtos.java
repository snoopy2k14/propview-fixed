package com.propview.dto;

import com.propview.model.Enquiry;
import com.propview.model.Property;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;
import java.math.BigDecimal;
import java.util.List;

public class Dtos {

    @Data @Builder @NoArgsConstructor @AllArgsConstructor
    public static class EnquiryRequest {
        @NotBlank private String firstName;
        @NotBlank private String lastName;
        @NotBlank @Email private String email;
        @NotBlank private String phone;
        private String propertyId;
        private String propertyTitle;
        private String propertyAddress;
        private String agentId;
        private String agentName;
        @NotNull private Enquiry.EnquiryType type;
        private String message;
        private String preferredViewingDate;
        private String preferredViewingTime;
        private String source;
    }

    @Data @Builder @NoArgsConstructor @AllArgsConstructor
    public static class PropertySearchRequest {
        private String location;
        private Property.ListingType listingType;
        private Property.PropertyType propertyType;
        private Integer minBedrooms;
        private Integer maxBedrooms;
        private BigDecimal minPrice;
        private BigDecimal maxPrice;
        private BigDecimal minRent;
        private BigDecimal maxRent;
        private Boolean garden;
        private Boolean parking;
        private Boolean petsAllowed;
        private String furnishing;
        private Boolean newBuild;
        private Boolean retirementHome;
        private String q;
        private int page;
        private int size;
        private String sortBy;
        private String sortDir;
    }

    @Data @Builder @NoArgsConstructor @AllArgsConstructor
    public static class ApiResponse<T> {
        private boolean success;
        private String message;
        private T data;

        public static <T> ApiResponse<T> success(T data, String msg) {
            return ApiResponse.<T>builder().success(true).message(msg).data(data).build();
        }
        public static <T> ApiResponse<T> error(String msg) {
            return ApiResponse.<T>builder().success(false).message(msg).build();
        }
    }

    @Data @Builder @NoArgsConstructor @AllArgsConstructor
    public static class PagedResponse<T> {
        private List<T> content;
        private int page;
        private int size;
        private long totalElements;
        private int totalPages;
        private boolean last;
    }

    @Data @Builder @NoArgsConstructor @AllArgsConstructor
    public static class StatsResponse {
        private long totalForSale;
        private long totalToRent;
        private long totalAgents;
        private long totalEnquiries;
        private long newEnquiries;
    }

    @Data @Builder @NoArgsConstructor @AllArgsConstructor
    public static class SaveToggleRequest {
        @NotBlank private String sessionId;
        @NotBlank private String propertyId;
    }
}

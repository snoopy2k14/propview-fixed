package com.propview.model;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDateTime;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
@Document(collection = "enquiries")
public class Enquiry {
    @Id private String id;
    private String firstName;
    private String lastName;
    private String email;
    private String phone;
    private String propertyId;
    private String propertyTitle;
    private String propertyAddress;
    private String agentId;
    private String agentName;
    private EnquiryType type;         // VIEWING, INFO, OFFER, MORTGAGE, GENERAL
    private String message;
    private String preferredViewingDate;
    private String preferredViewingTime;
    private EnquiryStatus status;     // NEW, CONTACTED, VIEWING_BOOKED, CLOSED
    private String source;
    private String ipAddress;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public enum EnquiryType  { VIEWING, INFO, OFFER, MORTGAGE, GENERAL }
    public enum EnquiryStatus{ NEW, CONTACTED, VIEWING_BOOKED, CLOSED }
}

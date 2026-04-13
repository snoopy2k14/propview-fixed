package com.propview.model;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDateTime;
import java.util.List;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
@Document(collection = "agents")
public class Agent {
    @Id private String id;
    private String name;
    private String slug;
    private String logoUrl;
    private String coverImageUrl;
    private String description;
    private String phone;
    private String email;
    private String website;
    private String addressLine1;
    private String town;
    private String postcode;
    private Double latitude;
    private Double longitude;
    private List<String> areasCovered;
    private AgentType type;            // ESTATE_AGENT, LETTINGS_AGENT, BOTH, DEVELOPER
    private Double averageRating;
    private Integer totalReviews;
    private Integer totalListings;
    private boolean featured;
    private boolean active;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public enum AgentType { ESTATE_AGENT, LETTINGS_AGENT, BOTH, DEVELOPER, ONLINE_AGENT }
}

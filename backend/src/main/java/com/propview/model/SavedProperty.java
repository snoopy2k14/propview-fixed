package com.propview.model;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDateTime;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
@Document(collection = "saved_properties")
public class SavedProperty {
    @Id private String id;
    private String sessionId;      // anonymous session or user ID
    private String propertyId;
    private String propertyTitle;
    private String propertyAddress;
    private String thumbnailUrl;
    private LocalDateTime savedAt;
}

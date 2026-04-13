package com.propview.repository;

import com.propview.model.SavedProperty;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface SavedPropertyRepository extends MongoRepository<SavedProperty, String> {
    List<SavedProperty> findBySessionId(String sessionId);
    Optional<SavedProperty> findBySessionIdAndPropertyId(String sessionId, String propertyId);
    void deleteBySessionIdAndPropertyId(String sessionId, String propertyId);
    boolean existsBySessionIdAndPropertyId(String sessionId, String propertyId);
}

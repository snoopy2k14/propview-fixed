package com.propview.repository;

import com.propview.model.Agent;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface AgentRepository extends MongoRepository<Agent, String> {
    Optional<Agent> findBySlug(String slug);
    List<Agent> findByActiveTrue();
    List<Agent> findByFeaturedTrueAndActiveTrue();
    List<Agent> findByTownContainingIgnoreCase(String town);
    long countByActiveTrue();
}

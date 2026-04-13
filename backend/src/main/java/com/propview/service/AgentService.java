package com.propview.service;

import com.propview.model.Agent;
import com.propview.repository.AgentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service @RequiredArgsConstructor
public class AgentService {
    private final AgentRepository agentRepository;

    public List<Agent> getAll() { return agentRepository.findByActiveTrue(); }
    public List<Agent> getFeatured() { return agentRepository.findByFeaturedTrueAndActiveTrue(); }
    public Optional<Agent> getById(String id) { return agentRepository.findById(id); }
    public Optional<Agent> getBySlug(String slug) { return agentRepository.findBySlug(slug); }
    public List<Agent> getByTown(String town) { return agentRepository.findByTownContainingIgnoreCase(town); }

    public Agent create(Agent agent) {
        agent.setCreatedAt(LocalDateTime.now());
        agent.setUpdatedAt(LocalDateTime.now());
        agent.setActive(true);
        return agentRepository.save(agent);
    }

    public Agent update(String id, Agent updated) {
        return agentRepository.findById(id).map(a -> {
            updated.setId(id);
            updated.setUpdatedAt(LocalDateTime.now());
            updated.setCreatedAt(a.getCreatedAt());
            return agentRepository.save(updated);
        }).orElseThrow(() -> new RuntimeException("Agent not found: " + id));
    }

    public void delete(String id) {
        agentRepository.findById(id).ifPresent(a -> {
            a.setActive(false);
            a.setUpdatedAt(LocalDateTime.now());
            agentRepository.save(a);
        });
    }
}

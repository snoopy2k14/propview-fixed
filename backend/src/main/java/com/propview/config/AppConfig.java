package com.propview.config;

import com.mongodb.client.MongoClient;
import com.mongodb.client.MongoCollection;
import com.mongodb.client.MongoDatabase;
import com.mongodb.client.model.IndexOptions;
import com.mongodb.client.model.Indexes;
import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.bson.Document;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.mongodb.config.EnableMongoAuditing;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import java.util.Arrays;
import java.util.List;

@Slf4j
@Configuration
@EnableWebSecurity
@EnableMongoAuditing
@RequiredArgsConstructor
public class AppConfig {

    private final MongoClient mongoClient;

    @Value("${app.cors.allowed-origins}") private String allowedOrigins;
    @Value("${spring.data.mongodb.database:propview}") private String dbName;

    // ─── Security ──────────────────────────────────────────────────────────────
    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .csrf(AbstractHttpConfigurer::disable)
            .cors(c -> c.configurationSource(corsSource()))
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(a -> a
                .requestMatchers("/api/**").permitAll()
                .requestMatchers("/api-docs/**", "/swagger-ui/**", "/swagger-ui.html").permitAll()
                .requestMatchers("/actuator/health", "/actuator/info").permitAll()
                .anyRequest().authenticated());
        return http.build();
    }

    @Bean
    public CorsConfigurationSource corsSource() {
        CorsConfiguration cfg = new CorsConfiguration();
        cfg.setAllowedOrigins(Arrays.asList(allowedOrigins.split(",")));
        cfg.setAllowedMethods(List.of("GET","POST","PUT","PATCH","DELETE","OPTIONS"));
        cfg.setAllowedHeaders(List.of("*"));
        cfg.setAllowCredentials(true);
        cfg.setMaxAge(3600L);
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/api/**", cfg);
        return source;
    }

    // ─── MongoDB Indexes ───────────────────────────────────────────────────────
    @PostConstruct
    public void createIndexes() {
        try {
            MongoDatabase db = mongoClient.getDatabase(dbName);

            MongoCollection<Document> props = db.getCollection("properties");
            props.createIndex(Indexes.ascending("slug"),         new IndexOptions().unique(true).sparse(true).name("idx_prop_slug"));
            props.createIndex(Indexes.ascending("listingType","active"), new IndexOptions().name("idx_prop_type_active"));
            props.createIndex(Indexes.ascending("agentId","active"),     new IndexOptions().name("idx_prop_agent"));
            props.createIndex(Indexes.ascending("featured","active"),    new IndexOptions().name("idx_prop_featured"));
            props.createIndex(Indexes.ascending("town","active"),        new IndexOptions().name("idx_prop_town"));
            props.createIndex(Indexes.ascending("postcode"),             new IndexOptions().name("idx_prop_postcode"));
            props.createIndex(Indexes.ascending("price"),                new IndexOptions().name("idx_prop_price"));
            props.createIndex(Indexes.ascending("rentPcm"),              new IndexOptions().name("idx_prop_rent"));
            props.createIndex(Indexes.descending("listedAt"),            new IndexOptions().name("idx_prop_listed"));
            props.createIndex(Indexes.ascending("bedrooms"),             new IndexOptions().name("idx_prop_beds"));

            MongoCollection<Document> agents = db.getCollection("agents");
            agents.createIndex(Indexes.ascending("slug"),  new IndexOptions().unique(true).sparse(true).name("idx_agent_slug"));
            agents.createIndex(Indexes.ascending("active"),new IndexOptions().name("idx_agent_active"));
            agents.createIndex(Indexes.ascending("town"),  new IndexOptions().name("idx_agent_town"));

            MongoCollection<Document> enquiries = db.getCollection("enquiries");
            enquiries.createIndex(Indexes.ascending("propertyId"),  new IndexOptions().name("idx_enq_prop"));
            enquiries.createIndex(Indexes.ascending("status"),      new IndexOptions().name("idx_enq_status"));
            enquiries.createIndex(Indexes.descending("createdAt"),  new IndexOptions().name("idx_enq_created"));

            log.info("MongoDB indexes created.");
        } catch (Exception e) {
            log.warn("Index creation warning: {}", e.getMessage());
        }
    }
}

package com.propview.repository;

import com.propview.model.Enquiry;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface EnquiryRepository extends MongoRepository<Enquiry, String> {
    Page<Enquiry> findByStatus(Enquiry.EnquiryStatus status, Pageable pageable);
    List<Enquiry> findByPropertyId(String propertyId);
    List<Enquiry> findByAgentId(String agentId);
    long countByStatus(Enquiry.EnquiryStatus status);
}

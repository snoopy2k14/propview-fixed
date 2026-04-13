package com.propview.service;

import com.propview.dto.Dtos;
import com.propview.model.Enquiry;
import com.propview.repository.EnquiryRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.*;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Optional;

@Slf4j @Service @RequiredArgsConstructor
public class EnquiryService {
    private final EnquiryRepository enquiryRepository;
    private final JavaMailSender mailSender;

    @Value("${app.enquiry.notification-email}") private String notificationEmail;

    public Enquiry create(Dtos.EnquiryRequest req, String ip) {
        Enquiry e = Enquiry.builder()
            .firstName(req.getFirstName()).lastName(req.getLastName())
            .email(req.getEmail()).phone(req.getPhone())
            .propertyId(req.getPropertyId()).propertyTitle(req.getPropertyTitle())
            .propertyAddress(req.getPropertyAddress())
            .agentId(req.getAgentId()).agentName(req.getAgentName())
            .type(req.getType()).message(req.getMessage())
            .preferredViewingDate(req.getPreferredViewingDate())
            .preferredViewingTime(req.getPreferredViewingTime())
            .source(req.getSource()).status(Enquiry.EnquiryStatus.NEW)
            .ipAddress(ip).createdAt(LocalDateTime.now()).updatedAt(LocalDateTime.now())
            .build();

        Enquiry saved = enquiryRepository.save(e);
        try { sendNotifications(saved); } catch (Exception ex) { log.error("Email failed: {}", ex.getMessage()); }
        return saved;
    }

    public Page<Enquiry> getAll(int page, int size) {
        return enquiryRepository.findAll(PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "createdAt")));
    }

    public Optional<Enquiry> getById(String id) { return enquiryRepository.findById(id); }

    public List<Enquiry> getByProperty(String propertyId) { return enquiryRepository.findByPropertyId(propertyId); }

    public Enquiry updateStatus(String id, Enquiry.EnquiryStatus status) {
        return enquiryRepository.findById(id).map(e -> {
            e.setStatus(status); e.setUpdatedAt(LocalDateTime.now());
            return enquiryRepository.save(e);
        }).orElseThrow(() -> new RuntimeException("Enquiry not found: " + id));
    }

    private void sendNotifications(Enquiry e) {
        SimpleMailMessage admin = new SimpleMailMessage();
        admin.setTo(notificationEmail);
        admin.setSubject("New " + e.getType() + " enquiry: " + e.getPropertyTitle());
        admin.setText(String.format("""
            New enquiry received on PropView
            ================================
            From: %s %s
            Email: %s | Phone: %s
            Property: %s
            Type: %s
            Date requested: %s %s
            Message: %s
            Received: %s
            """, e.getFirstName(), e.getLastName(), e.getEmail(), e.getPhone(),
            e.getPropertyTitle() != null ? e.getPropertyTitle() : "General",
            e.getType(),
            e.getPreferredViewingDate() != null ? e.getPreferredViewingDate() : "N/A",
            e.getPreferredViewingTime() != null ? e.getPreferredViewingTime() : "",
            e.getMessage() != null ? e.getMessage() : "—",
            LocalDateTime.now().format(DateTimeFormatter.ofPattern("dd/MM/yyyy HH:mm"))));
        mailSender.send(admin);

        SimpleMailMessage confirm = new SimpleMailMessage();
        confirm.setTo(e.getEmail());
        confirm.setSubject("Your enquiry has been received – PropView");
        confirm.setText(String.format("""
            Dear %s,
            
            Thank you for your enquiry. We've passed your details to the agent and they will be in touch shortly.
            
            Property: %s
            Enquiry ref: %s
            
            Best regards,
            PropView Team
            """, e.getFirstName(), e.getPropertyTitle() != null ? e.getPropertyTitle() : "General enquiry", e.getId()));
        mailSender.send(confirm);
    }
}

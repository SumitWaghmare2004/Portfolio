package com.sumitwaghmare.portfolio.service;

import com.sumitwaghmare.portfolio.dto.ContactRequest;
import com.sumitwaghmare.portfolio.dto.ContactResponse;
import com.sumitwaghmare.portfolio.entity.ContactMessage;
import com.sumitwaghmare.portfolio.repository.ContactMessageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.time.LocalDateTime;

/**
 * Service class for processing contact form submissions
 * 
 * Handles contact form data validation, storage, and WhatsApp integration
 */
@Service
public class ContactService {
    
    @Value("${whatsapp.phone.number:919665658240}")
    private String whatsappPhoneNumber;
    
    @Autowired
    private ContactMessageRepository contactMessageRepository;
    
    /**
     * Process contact form submission
     * 
     * @param contactRequest Contact form data
     * @return Response with WhatsApp URL and success status
     */
    public ContactResponse processContactForm(ContactRequest contactRequest) {
        try {
            // Save contact message to database (optional)
            saveContactMessage(contactRequest);
            
            // Generate WhatsApp message
            String whatsappMessage = generateWhatsAppMessage(contactRequest);
            String encodedMessage = URLEncoder.encode(whatsappMessage, StandardCharsets.UTF_8);
            
            // Create WhatsApp URL
            String whatsappUrl = String.format(
                "https://wa.me/%s?text=%s", 
                whatsappPhoneNumber, 
                encodedMessage
            );
            
            // Create response
            ContactResponse response = new ContactResponse();
            response.setSuccess(true);
            response.setMessage("Message processed successfully! Redirecting to WhatsApp...");
            response.setWhatsappUrl(whatsappUrl);
            
            return response;
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to process contact form", e);
        }
    }
    
    /**
     * Save contact message to database
     */
    private void saveContactMessage(ContactRequest contactRequest) {
        try {
            ContactMessage message = new ContactMessage();
            message.setName(contactRequest.getName());
            message.setEmail(contactRequest.getEmail());
            message.setSubject(contactRequest.getSubject());
            message.setMessage(contactRequest.getMessage());
            message.setSubmittedAt(LocalDateTime.now());
            message.setProcessed(true);
            
            contactMessageRepository.save(message);
        } catch (Exception e) {
            // Log error but don't fail the entire process
            System.err.println("Failed to save contact message: " + e.getMessage());
        }
    }
    
    /**
     * Generate formatted WhatsApp message
     */
    private String generateWhatsAppMessage(ContactRequest contactRequest) {
        StringBuilder messageBuilder = new StringBuilder();
        
        messageBuilder.append("🔥 *NEW CONTACT FROM PORTFOLIO WEBSITE* 🔥\n\n");
        messageBuilder.append("👤 *Name:* ").append(contactRequest.getName()).append("\n");
        messageBuilder.append("📧 *Email:* ").append(contactRequest.getEmail()).append("\n");
        
        if (contactRequest.getSubject() != null && !contactRequest.getSubject().trim().isEmpty()) {
            messageBuilder.append("📝 *Subject:* ").append(contactRequest.getSubject()).append("\n");
        }
        
        messageBuilder.append("\n💬 *Message:*\n");
        messageBuilder.append(contactRequest.getMessage()).append("\n\n");
        messageBuilder.append("⏰ *Submitted:* ").append(LocalDateTime.now().toString()).append("\n");
        messageBuilder.append("\n🚀 *Let's connect and discuss!*");
        
        return messageBuilder.toString();
    }
}
package com.sumitwaghmare.portfolio.controller;

import com.sumitwaghmare.portfolio.dto.ContactRequest;
import com.sumitwaghmare.portfolio.dto.ContactResponse;
import com.sumitwaghmare.portfolio.service.ContactService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * REST Controller for handling contact form submissions
 * 
 * This controller processes contact form data and integrates with
 * WhatsApp for message forwarding functionality.
 */
@RestController
@RequestMapping("/api/contact")
@CrossOrigin(origins = "*")
public class ContactController {
    
    @Autowired
    private ContactService contactService;
    
    /**
     * Handle contact form submission
     * 
     * @param contactRequest Contact form data
     * @return Response with WhatsApp redirect URL
     */
    @PostMapping("/submit")
    public ResponseEntity<ContactResponse> submitContact(@Valid @RequestBody ContactRequest contactRequest) {
        try {
            ContactResponse response = contactService.processContactForm(contactRequest);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            ContactResponse errorResponse = new ContactResponse();
            errorResponse.setSuccess(false);
            errorResponse.setMessage("Error processing contact form: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
        }
    }
    
    /**
     * Health check endpoint
     */
    @GetMapping("/health")
    public ResponseEntity<String> healthCheck() {
        return ResponseEntity.ok("Contact API is running successfully!");
    }
}
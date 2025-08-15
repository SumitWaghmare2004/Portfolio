package com.sumitwaghmare.portfolio.dto;

/**
 * Data Transfer Object for contact form responses
 */
public class ContactResponse {
    
    private boolean success;
    private String message;
    private String whatsappUrl;
    
    // Default constructor
    public ContactResponse() {}
    
    // Parameterized constructor
    public ContactResponse(boolean success, String message, String whatsappUrl) {
        this.success = success;
        this.message = message;
        this.whatsappUrl = whatsappUrl;
    }
    
    // Getters and Setters
    public boolean isSuccess() {
        return success;
    }
    
    public void setSuccess(boolean success) {
        this.success = success;
    }
    
    public String getMessage() {
        return message;
    }
    
    public void setMessage(String message) {
        this.message = message;
    }
    
    public String getWhatsappUrl() {
        return whatsappUrl;
    }
    
    public void setWhatsappUrl(String whatsappUrl) {
        this.whatsappUrl = whatsappUrl;
    }
    
    @Override
    public String toString() {
        return "ContactResponse{" +
                "success=" + success +
                ", message='" + message + '\'' +
                ", whatsappUrl='" + whatsappUrl + '\'' +
                '}';
    }
}
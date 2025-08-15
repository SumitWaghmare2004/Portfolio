package com.sumitwaghmare.portfolio.repository;

import com.sumitwaghmare.portfolio.entity.ContactMessage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

/**
 * Repository interface for ContactMessage entity
 */
@Repository
public interface ContactMessageRepository extends JpaRepository<ContactMessage, Long> {
    
    // Find messages by email
    List<ContactMessage> findByEmailOrderBySubmittedAtDesc(String email);
    
    // Find unprocessed messages
    List<ContactMessage> findByProcessedFalseOrderBySubmittedAtDesc();
    
    // Find messages within date range
    @Query("SELECT cm FROM ContactMessage cm WHERE cm.submittedAt BETWEEN :startDate AND :endDate ORDER BY cm.submittedAt DESC")
    List<ContactMessage> findByDateRange(LocalDateTime startDate, LocalDateTime endDate);
    
    // Count total messages
    long count();
    
    // Count messages by processed status
    long countByProcessed(boolean processed);
}
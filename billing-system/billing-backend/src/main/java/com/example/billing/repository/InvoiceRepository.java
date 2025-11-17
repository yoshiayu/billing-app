package com.example.billing.repository;

import com.example.billing.domain.Invoice;
import com.example.billing.domain.InvoiceStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface InvoiceRepository extends JpaRepository<Invoice, Long> {

    List<Invoice> findByStatus(InvoiceStatus status);

    List<Invoice> findByCustomerId(Long customerId);

    List<Invoice> findByCustomerIdAndStatus(Long customerId, InvoiceStatus status);
}

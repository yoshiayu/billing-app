package com.example.billing.web;

import com.example.billing.domain.Customer;
import com.example.billing.domain.Invoice;
import com.example.billing.domain.InvoiceStatus;
import com.example.billing.repository.CustomerRepository;
import com.example.billing.repository.InvoiceRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/invoices")
@CrossOrigin(origins = "http://localhost:5173")
public class InvoiceController {

    private final InvoiceRepository invoiceRepository;
    private final CustomerRepository customerRepository;

    public InvoiceController(InvoiceRepository invoiceRepository,
                             CustomerRepository customerRepository) {
        this.invoiceRepository = invoiceRepository;
        this.customerRepository = customerRepository;
    }

    @GetMapping
    public List<Invoice> list(
            @RequestParam(required = false) InvoiceStatus status,
            @RequestParam(required = false) Long customerId
    ) {
        if (status != null && customerId != null) {
            return invoiceRepository.findByCustomerIdAndStatus(customerId, status);
        } else if (status != null) {
            return invoiceRepository.findByStatus(status);
        } else if (customerId != null) {
            return invoiceRepository.findByCustomerId(customerId);
        } else {
            return invoiceRepository.findAll();
        }
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Invoice create(@RequestBody InvoiceRequest request) {
        Customer customer = customerRepository.findById(request.getCustomerId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "Customer not found"));

        Invoice invoice = new Invoice(
                customer,
                request.getTitle(),
                request.getAmount(),
                request.getDueDate(),
                request.getStatus() != null ? request.getStatus() : InvoiceStatus.UNPAID,
                request.getNote()
        );
        return invoiceRepository.save(invoice);
    }

    @PatchMapping("/{id}/status")
    public Invoice updateStatus(@PathVariable Long id,
                                @RequestBody StatusUpdateRequest request) {
        Invoice invoice = invoiceRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Invoice not found"));

        if (request.getStatus() == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "status is required");
        }

        invoice.setStatus(request.getStatus());
        return invoiceRepository.save(invoice);
    }
}

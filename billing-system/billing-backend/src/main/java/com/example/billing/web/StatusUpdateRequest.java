package com.example.billing.web;

import com.example.billing.domain.InvoiceStatus;

public class StatusUpdateRequest {

    private InvoiceStatus status;

    public StatusUpdateRequest() {
    }

    public InvoiceStatus getStatus() {
        return status;
    }

    public void setStatus(InvoiceStatus status) {
        this.status = status;
    }
}

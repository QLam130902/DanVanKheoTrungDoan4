package com.danvankheo.dto;

import lombok.Data;

@Data
public class RequestStatusUpdateDTO {
    private String status; // PENDING, APPROVED, REJECTED, COMPLETED
    private String responseMessage;
}

package com.danvankheo.controllers;

import com.danvankheo.dto.MobilizationRequestDTO;
import com.danvankheo.dto.RequestStatusUpdateDTO;
import com.danvankheo.models.MassMobilizationRequest;
import com.danvankheo.services.RequestService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/requests")
@CrossOrigin(origins = "*")
public class RequestController {
    @Autowired
    private RequestService requestService;

    @PostMapping
    @PreAuthorize("hasRole('LOCAL')")
    public MassMobilizationRequest createRequest(@RequestBody MobilizationRequestDTO dto) {
        UserDetails userDetails = (UserDetails) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        return requestService.createRequest(dto, userDetails.getUsername());
    }

    @GetMapping("/my")
    @PreAuthorize("hasRole('LOCAL')")
    public List<MassMobilizationRequest> getMyRequests() {
        UserDetails userDetails = (UserDetails) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        return requestService.getRequestsForUser(userDetails.getUsername());
    }

    @GetMapping
    @PreAuthorize("hasRole('OFFICER') or hasRole('ADMIN')")
    public List<MassMobilizationRequest> getAllRequests() {
        return requestService.getAllRequests();
    }

    @PutMapping("/{id}/status")
    @PreAuthorize("hasRole('OFFICER') or hasRole('ADMIN')")
    public MassMobilizationRequest updateStatus(@PathVariable Long id, @RequestBody RequestStatusUpdateDTO dto) {
        UserDetails userDetails = (UserDetails) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        return requestService.updateRequestStatus(id, dto.getStatus(), dto.getResponseMessage(), userDetails.getUsername());
    }
}

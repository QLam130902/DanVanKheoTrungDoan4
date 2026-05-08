package com.danvankheo.services;

import com.danvankheo.dto.MobilizationRequestDTO;
import com.danvankheo.models.MassMobilizationRequest;
import com.danvankheo.models.User;
import com.danvankheo.repositories.MassMobilizationRequestRepository;
import com.danvankheo.repositories.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RequestService {
    @Autowired
    private MassMobilizationRequestRepository requestRepository;

    @Autowired
    private UserRepository userRepository;

    public MassMobilizationRequest createRequest(MobilizationRequestDTO dto, String username) {
        User requester = userRepository.findByUsername(username).orElseThrow();
        
        MassMobilizationRequest request = new MassMobilizationRequest();
        request.setTitle(dto.getTitle());
        request.setDescription(dto.getDescription());
        request.setRequester(requester);
        
        return requestRepository.save(request);
    }

    public List<MassMobilizationRequest> getRequestsForUser(String username) {
        User user = userRepository.findByUsername(username).orElseThrow();
        return requestRepository.findByRequester(user);
    }

    public List<MassMobilizationRequest> getAllRequests() {
        return requestRepository.findAll();
    }

    public MassMobilizationRequest updateRequestStatus(Long id, String status, String responseMessage, String officerUsername) {
        MassMobilizationRequest request = requestRepository.findById(id).orElseThrow();
        User officer = userRepository.findByUsername(officerUsername).orElseThrow();
        
        request.setStatus(com.danvankheo.models.RequestStatus.valueOf(status));
        request.setResponseMessage(responseMessage);
        request.setAssignedOfficer(officer);
        
        return requestRepository.save(request);
    }
}

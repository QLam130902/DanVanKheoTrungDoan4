package com.danvankheo.repositories;

import com.danvankheo.models.MassMobilizationRequest;
import com.danvankheo.models.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MassMobilizationRequestRepository extends JpaRepository<MassMobilizationRequest, Long> {
    List<MassMobilizationRequest> findByRequester(User requester);
}

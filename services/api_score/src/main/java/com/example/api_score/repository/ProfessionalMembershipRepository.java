package com.example.api_score.repository;

import com.example.api_score.model.ProfessionalMembership;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ProfessionalMembershipRepository extends JpaRepository<ProfessionalMembership, Long> {
}

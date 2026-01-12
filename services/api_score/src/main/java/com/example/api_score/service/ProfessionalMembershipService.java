package com.example.api_score.service;

import com.example.api_score.exception.ResourceNotFoundException;
import com.example.api_score.model.ProfessionalMembership;
import com.example.api_score.repository.ProfessionalMembershipRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProfessionalMembershipService {

    private final ProfessionalMembershipRepository professionalMembershipRepository;

    @Autowired
    public ProfessionalMembershipService(ProfessionalMembershipRepository professionalMembershipRepository) {
        this.professionalMembershipRepository = professionalMembershipRepository;
    }

    public List<ProfessionalMembership> getAllProfessionalMemberships() {
        return professionalMembershipRepository.findAll();
    }

    public ProfessionalMembership getProfessionalMembershipById(Long id) {
        return professionalMembershipRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("ProfessionalMembership not found with id: " + id));
    }

    public ProfessionalMembership createProfessionalMembership(ProfessionalMembership professionalMembership) {
        return professionalMembershipRepository.save(professionalMembership);
    }

    public ProfessionalMembership updateProfessionalMembership(Long id, ProfessionalMembership membershipDetails) {
        ProfessionalMembership membership = professionalMembershipRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("ProfessionalMembership not found with id: " + id));

        membership.setAssessmentForm(membershipDetails.getAssessmentForm());
        membership.setBodyName(membershipDetails.getBodyName());
        membership.setMembershipIdNumber(membershipDetails.getMembershipIdNumber());
        membership.setMembershipType(membershipDetails.getMembershipType());
        membership.setSelfApiScore(membershipDetails.getSelfApiScore());
        membership.setHodApiScore(membershipDetails.getHodApiScore());
        return professionalMembershipRepository.save(membership);
    }

    public void deleteProfessionalMembership(Long id) {
        if (!professionalMembershipRepository.existsById(id)) {
            throw new ResourceNotFoundException("ProfessionalMembership not found with id: " + id);
        }
        professionalMembershipRepository.deleteById(id);
    }
}

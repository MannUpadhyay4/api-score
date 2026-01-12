package com.example.api_score.controller;

import com.example.api_score.model.ProfessionalMembership;
import com.example.api_score.service.ProfessionalMembershipService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/professional-memberships")
public class ProfessionalMembershipController {

    @Autowired
    private ProfessionalMembershipService professionalMembershipService;

    @GetMapping
    public List<ProfessionalMembership> getAllProfessionalMemberships() {
        return professionalMembershipService.getAllProfessionalMemberships();
    }

    @GetMapping("/{id}")
    public ProfessionalMembership getProfessionalMembershipById(@PathVariable Long id) {
        return professionalMembershipService.getProfessionalMembershipById(id);
    }

    @PostMapping
    public ProfessionalMembership createProfessionalMembership(@RequestBody ProfessionalMembership professionalMembership) {
        return professionalMembershipService.createProfessionalMembership(professionalMembership);
    }

    @PutMapping("/{id}")
    public ProfessionalMembership updateProfessionalMembership(@PathVariable Long id, @RequestBody ProfessionalMembership membershipDetails) {
        return professionalMembershipService.updateProfessionalMembership(id, membershipDetails);
    }

    @DeleteMapping("/{id}")
    public void deleteProfessionalMembership(@PathVariable Long id) {
        professionalMembershipService.deleteProfessionalMembership(id);
    }
}

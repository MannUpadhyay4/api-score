package com.example.api_score.security;

import com.example.api_score.appUser.AppUser;
import com.example.api_score.appUser.AppUserRole;
import com.example.api_score.model.AssessmentForm;
import com.example.api_score.repository.AssessmentFormRepository;
import lombok.AllArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

@Service("securityService")
public class SecurityService {

    private final AssessmentFormRepository assessmentFormRepository;

    public SecurityService(AssessmentFormRepository assessmentFormRepository) {
        this.assessmentFormRepository = assessmentFormRepository;
    }

    /**
     * Check if the authenticated user is the owner of the assessment form
     */
    public boolean isFormOwner(Long formId, Authentication authentication) {
        if (authentication == null || !authentication.isAuthenticated()) {
            return false;
        }

        AppUser user = (AppUser) authentication.getPrincipal();
        AssessmentForm form = assessmentFormRepository.findById(formId).orElse(null);
        
        if (form == null) {
            return false;
        }

        return form.getFaculty().getId().equals(user.getId());
    }

    /**
     * Check if user has HOD role and form is in their department
     */
    public boolean isHodForForm(Long formId, Authentication authentication) {
        if (authentication == null || !authentication.isAuthenticated()) {
            return false;
        }

        AppUser user = (AppUser) authentication.getPrincipal();
        
        if (!user.getAppUserRole().equals(AppUserRole.HOD)) {
            return false;
        }

        AssessmentForm form = assessmentFormRepository.findById(formId).orElse(null);
        
        if (form == null) {
            return false;
        }

        // Check if HOD's department matches faculty's department
        return user.getDepartment() != null && 
               user.getDepartment().equals(form.getFaculty().getDepartment());
    }

    /**
     * Check if user can review the form based on their role and form status
     */
    public boolean canReviewForm(Long formId, Authentication authentication) {
        if (authentication == null || !authentication.isAuthenticated()) {
            return false;
        }

        AppUser user = (AppUser) authentication.getPrincipal();
        AssessmentForm form = assessmentFormRepository.findById(formId).orElse(null);
        
        if (form == null) {
            return false;
        }

        String status = form.getStatus();
        AppUserRole role = user.getAppUserRole();

        // Check if user's role matches the current review stage
        switch (role) {
            case HOD:
                return status.equals("submitted") && isHodForForm(formId, authentication);
            case DEAN:
                return status.equals("hod_review");
            case VC:
                return status.equals("dean_review");
            default:
                return false;
        }
    }

    /**
     * Check if user has specific role
     */
    public boolean hasRole(Authentication authentication, String role) {
        if (authentication == null || !authentication.isAuthenticated()) {
            return false;
        }

        AppUser user = (AppUser) authentication.getPrincipal();
        return user.getAppUserRole().name().equals(role);
    }
}

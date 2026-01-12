package com.example.api_score.service;

import com.example.api_score.appUser.AppUser;
import com.example.api_score.appUser.AppUserRole;
import com.example.api_score.controller.AssessmentFormController;
import com.example.api_score.exception.ResourceNotFoundException;
import com.example.api_score.model.AssessmentForm;
import com.example.api_score.repository.AssessmentFormRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.Date;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class AssessmentFormService {

    private final AssessmentFormRepository assessmentFormRepository;

    @Autowired
    public AssessmentFormService(AssessmentFormRepository assessmentFormRepository) {
        this.assessmentFormRepository = assessmentFormRepository;
    }

    public List<AssessmentForm> getAllAssessmentForms() {
        return assessmentFormRepository.findAll();
    }

    public AssessmentForm getAssessmentFormById(Long id) {
        return assessmentFormRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("AssessmentForm not found with id: " + id));
    }

    public AssessmentForm createAssessmentForm(AssessmentForm assessmentForm) {
        return assessmentFormRepository.save(assessmentForm);
    }

    public AssessmentForm updateAssessmentForm(Long id, AssessmentForm formDetails) {
        AssessmentForm form = assessmentFormRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("AssessmentForm not found with id: " + id));

        form.setFaculty(formDetails.getFaculty());
        form.setAcademicYear(formDetails.getAcademicYear());
        form.setStatus(formDetails.getStatus());
        form.setTotalApiScore(formDetails.getTotalApiScore());
        form.setFacultySubmittedAt(formDetails.getFacultySubmittedAt());
        form.setHodReviewedAt(formDetails.getHodReviewedAt());
        form.setDeanReviewedAt(formDetails.getDeanReviewedAt());
        form.setVcReviewedAt(formDetails.getVcReviewedAt());
        return assessmentFormRepository.save(form);
    }

    public void deleteAssessmentForm(Long id) {
        if (!assessmentFormRepository.existsById(id)) {
            throw new ResourceNotFoundException("AssessmentForm not found with id: " + id);
        }
        assessmentFormRepository.deleteById(id);
    }

    public List<AssessmentForm> getAllForUser(Authentication authentication) {
        AppUser currentUser = (AppUser) authentication.getPrincipal();
        if (currentUser.getAppUserRole() == AppUserRole.FACULTY) {
            return assessmentFormRepository.findAll().stream()
                    .filter(form -> form.getFaculty().getId().equals(currentUser.getId()))
                    .collect(Collectors.toList());
        } else if (currentUser.getAppUserRole() == AppUserRole.HOD) {
            return assessmentFormRepository.findAll().stream()
                    .filter(form -> form.getFaculty().getDepartment().equals(currentUser.getDepartment()))
                    .collect(Collectors.toList());
        } else {
            return assessmentFormRepository.findAll();
        }
    }

    public AssessmentForm getFormForUser(Long id, Authentication authentication) {
        AppUser currentUser = (AppUser) authentication.getPrincipal();
        AssessmentForm form = getAssessmentFormById(id);
        if (currentUser.getAppUserRole() == AppUserRole.FACULTY && !form.getFaculty().getId().equals(currentUser.getId())) {
            throw new AccessDeniedException("You are not authorized to view this form.");
        }
        if (currentUser.getAppUserRole() == AppUserRole.HOD && !form.getFaculty().getDepartment().equals(currentUser.getDepartment())) {
            throw new AccessDeniedException("You are not authorized to view this form.");
        }
        return form;
    }

    public AssessmentForm createForm(AssessmentForm assessmentForm, Authentication authentication) {
        AppUser currentUser = (AppUser) authentication.getPrincipal();
        assessmentForm.setFaculty(currentUser);
        assessmentForm.setStatus("DRAFT");
        return assessmentFormRepository.save(assessmentForm);
    }

    public AssessmentForm submitForm(Long id) {
        AssessmentForm form = getAssessmentFormById(id);
        form.setStatus("SUBMITTED");
        form.setFacultySubmittedAt(Date.from(LocalDateTime.now().atZone(ZoneId.systemDefault()).toInstant()));
        return assessmentFormRepository.save(form);
    }

    public AssessmentForm hodReview(Long id, AssessmentFormController.ReviewRequest review, Authentication authentication) {
        AssessmentForm form = getAssessmentFormById(id);
        form.setStatus("HOD_REVIEW");
        // In a real application, you would calculate the score based on the form content
        // For now, we just set the score and remarks from the review request
        form.setTotalApiScore(review.getVerifiedScore());
        // form.setHodRemarks(review.getRemarks());
        form.setHodReviewedAt(Date.from(LocalDateTime.now().atZone(ZoneId.systemDefault()).toInstant()));
        return assessmentFormRepository.save(form);
    }

    public AssessmentForm deanReview(Long id, AssessmentFormController.ReviewRequest review, Authentication authentication) {
        AssessmentForm form = getAssessmentFormById(id);
        form.setStatus("DEAN_REVIEW");
        form.setTotalApiScore(review.getVerifiedScore());
        // form.setDeanRemarks(review.getRemarks());
        form.setDeanReviewedAt(Date.from(LocalDateTime.now().atZone(ZoneId.systemDefault()).toInstant()));
        return assessmentFormRepository.save(form);
    }

    public AssessmentForm vcReview(Long id, AssessmentFormController.ReviewRequest review, Authentication authentication) {
        AssessmentForm form = getAssessmentFormById(id);
        form.setStatus("VC_REVIEW");
        form.setTotalApiScore(review.getVerifiedScore());
        // form.setVcRemarks(review.getRemarks());
        form.setVcReviewedAt(Date.from(LocalDateTime.now().atZone(ZoneId.systemDefault()).toInstant()));
        return assessmentFormRepository.save(form);
    }
}

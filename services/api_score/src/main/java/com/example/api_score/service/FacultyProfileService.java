package com.example.api_score.service;

import com.example.api_score.exception.ResourceNotFoundException;
import com.example.api_score.model.FacultyProfile;
import com.example.api_score.repository.FacultyProfileRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FacultyProfileService {

    private final FacultyProfileRepository facultyProfileRepository;

    @Autowired
    public FacultyProfileService(FacultyProfileRepository facultyProfileRepository) {
        this.facultyProfileRepository = facultyProfileRepository;
    }

    public List<FacultyProfile> getAllFacultyProfiles() {
        return facultyProfileRepository.findAll();
    }

    public FacultyProfile getFacultyProfileById(Long id) {
        return facultyProfileRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("FacultyProfile not found with id: " + id));
    }

    public FacultyProfile createFacultyProfile(FacultyProfile facultyProfile) {
        return facultyProfileRepository.save(facultyProfile);
    }

    public FacultyProfile updateFacultyProfile(Long id, FacultyProfile profileDetails) {
        FacultyProfile profile = facultyProfileRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("FacultyProfile not found with id: " + id));

        profile.setUser(profileDetails.getUser());
        profile.setQualifications(profileDetails.getQualifications());
        profile.setPresentDesignation(profileDetails.getPresentDesignation());
        profile.setPayScale(profileDetails.getPayScale());
        profile.setGrossPay(profileDetails.getGrossPay());
        profile.setSpecialization(profileDetails.getSpecialization());
        profile.setCurrentInterest(profileDetails.getCurrentInterest());
        return facultyProfileRepository.save(profile);
    }

    public void deleteFacultyProfile(Long id) {
        if (!facultyProfileRepository.existsById(id)) {
            throw new ResourceNotFoundException("FacultyProfile not found with id: " + id);
        }
        facultyProfileRepository.deleteById(id);
    }
}

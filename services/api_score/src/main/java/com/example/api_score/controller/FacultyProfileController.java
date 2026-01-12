package com.example.api_score.controller;

import com.example.api_score.model.FacultyProfile;
import com.example.api_score.service.FacultyProfileService;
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
@RequestMapping("/faculty-profiles")
public class FacultyProfileController {

    private final FacultyProfileService facultyProfileService;

    @Autowired
    public FacultyProfileController(FacultyProfileService facultyProfileService) {
        this.facultyProfileService = facultyProfileService;
    }

    @GetMapping
    public List<FacultyProfile> getAllFacultyProfiles() {
        return facultyProfileService.getAllFacultyProfiles();
    }

    @GetMapping("/{id}")
    public FacultyProfile getFacultyProfileById(@PathVariable Long id) {
        return facultyProfileService.getFacultyProfileById(id);
    }

    @PostMapping
    public FacultyProfile createFacultyProfile(@RequestBody FacultyProfile facultyProfile) {
        return facultyProfileService.createFacultyProfile(facultyProfile);
    }

    @PutMapping("/{id}")
    public FacultyProfile updateFacultyProfile(@PathVariable Long id, @RequestBody FacultyProfile profileDetails) {
        return facultyProfileService.updateFacultyProfile(id, profileDetails);
    }

    @DeleteMapping("/{id}")
    public void deleteFacultyProfile(@PathVariable Long id) {
        facultyProfileService.deleteFacultyProfile(id);
    }
}

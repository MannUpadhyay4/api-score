package com.example.api_score.service;

import com.example.api_score.exception.ResourceNotFoundException;
import com.example.api_score.model.CourseTaught;
import com.example.api_score.repository.CourseTaughtRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CourseTaughtService {

    private final CourseTaughtRepository courseTaughtRepository;

    @Autowired
    public CourseTaughtService(CourseTaughtRepository courseTaughtRepository) {
        this.courseTaughtRepository = courseTaughtRepository;
    }

    public List<CourseTaught> getAllCoursesTaught() {
        return courseTaughtRepository.findAll();
    }

    public CourseTaught getCourseTaughtById(Long id) {
        return courseTaughtRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("CourseTaught not found with id: " + id));
    }

    public CourseTaught createCourseTaught(CourseTaught courseTaught) {
        return courseTaughtRepository.save(courseTaught);
    }

    public CourseTaught updateCourseTaught(Long id, CourseTaught courseDetails) {
        CourseTaught course = courseTaughtRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("CourseTaught not found with id: " + id));

        course.setAssessmentForm(courseDetails.getAssessmentForm());
        course.setSemester(courseDetails.getSemester());
        course.setCourseCode(courseDetails.getCourseCode());
        course.setCourseTitle(courseDetails.getCourseTitle());
        course.setContactHoursPerWeek(courseDetails.getContactHoursPerWeek());
        course.setScheduledHours(courseDetails.getScheduledHours());
        course.setEngagedHours(courseDetails.getEngagedHours());
        course.setSelfApiScore(courseDetails.getSelfApiScore());
        course.setHodApiScore(courseDetails.getHodApiScore());
        course.setHodRemarks(courseDetails.getHodRemarks());
        return courseTaughtRepository.save(course);
    }

    public void deleteCourseTaught(Long id) {
        if (!courseTaughtRepository.existsById(id)) {
            throw new ResourceNotFoundException("CourseTaught not found with id: " + id);
        }
        courseTaughtRepository.deleteById(id);
    }
}

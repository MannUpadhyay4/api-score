package com.example.api_score.service;

import com.example.api_score.exception.ResourceNotFoundException;
import com.example.api_score.model.TrainingProgram;
import com.example.api_score.repository.TrainingProgramRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TrainingProgramService {

    private final TrainingProgramRepository trainingProgramRepository;

    @Autowired
    public TrainingProgramService(TrainingProgramRepository trainingProgramRepository) {
        this.trainingProgramRepository = trainingProgramRepository;
    }

    public List<TrainingProgram> getAllTrainingPrograms() {
        return trainingProgramRepository.findAll();
    }

    public TrainingProgram getTrainingProgramById(Long id) {
        return trainingProgramRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("TrainingProgram not found with id: " + id));
    }

    public TrainingProgram createTrainingProgram(TrainingProgram trainingProgram) {
        return trainingProgramRepository.save(trainingProgram);
    }

    public TrainingProgram updateTrainingProgram(Long id, TrainingProgram programDetails) {
        TrainingProgram program = trainingProgramRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("TrainingProgram not found with id: " + id));

        program.setAssessmentForm(programDetails.getAssessmentForm());
        program.setTitle(programDetails.getTitle());
        program.setStartDate(programDetails.getStartDate());
        program.setEndDate(programDetails.getEndDate());
        program.setDurationDays(programDetails.getDurationDays());
        program.setSponsoringAgency(programDetails.getSponsoringAgency());
        program.setOrganization(programDetails.getOrganization());
        program.setPlace(programDetails.getPlace());
        program.setParticipationType(programDetails.getParticipationType());
        program.setRole(programDetails.getRole());
        program.setSelfApiScore(programDetails.getSelfApiScore());
        program.setHodApiScore(programDetails.getHodApiScore());
        program.setHodRemarks(programDetails.getHodRemarks());
        return trainingProgramRepository.save(program);
    }

    public void deleteTrainingProgram(Long id) {
        if (!trainingProgramRepository.existsById(id)) {
            throw new ResourceNotFoundException("TrainingProgram not found with id: " + id);
        }
        trainingProgramRepository.deleteById(id);
    }
}

package com.placement.placement_portal.controller;

import com.placement.placement_portal.entity.Application;
import com.placement.placement_portal.repository.ApplicationRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/applications")
@CrossOrigin(origins = "http://localhost:5173")
public class ApplicationController {

    private final ApplicationRepository applicationRepository;

    public ApplicationController(
            ApplicationRepository applicationRepository) {

        this.applicationRepository = applicationRepository;
    }

    // CREATE APPLICATION

    @PostMapping
    public Application applyForJob(
            @RequestBody Application application) {

        if (application.getStatus() == null ||
                application.getStatus().isEmpty()) {

            application.setStatus("Applied");
        }

        return applicationRepository.save(application);
    }


    // GET ALL APPLICATIONS

    @GetMapping
    public List<Application> getAllApplications() {

        return applicationRepository.findAll();
    }


    // GET APPLICATIONS OF ONE USER

    @GetMapping("/user/{userId}")
    public List<Application> getUserApplications(
            @PathVariable Long userId) {

        return applicationRepository.findByUserId(userId);
    }


    // GET ONE APPLICATION

    @GetMapping("/{id}")
    public Application getApplication(
            @PathVariable Long id) {

        return applicationRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Application not found"));
    }


    // UPDATE APPLICATION STATUS

    @PutMapping("/{id}")
    public Application updateApplication(
            @PathVariable Long id,
            @RequestBody Application updatedApplication) {

        Application application =
                applicationRepository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Application not found"));

        application.setStatus(
                updatedApplication.getStatus()
        );

        return applicationRepository.save(application);
    }


    // DELETE APPLICATION

    @DeleteMapping("/{id}")
    public String deleteApplication(
            @PathVariable Long id) {

        applicationRepository.deleteById(id);

        return "Application deleted successfully";
    }
}
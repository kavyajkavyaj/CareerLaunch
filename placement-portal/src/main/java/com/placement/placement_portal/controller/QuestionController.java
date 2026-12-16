package com.placement.placement_portal.controller;

import com.placement.placement_portal.entity.Question;
import com.placement.placement_portal.repository.QuestionRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/questions")
@CrossOrigin(origins = "http://localhost:5173")
public class QuestionController {

    private final QuestionRepository questionRepository;

    public QuestionController(QuestionRepository questionRepository) {
        this.questionRepository = questionRepository;
    }

    @PostMapping
    public List<Question> addQuestions(@RequestBody List<Question> questions) {
        return questionRepository.saveAll(questions);
    }

    @GetMapping
    public List<Question> getQuestions() {
        return questionRepository.findAll();
    }
}
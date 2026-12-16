package com.placement.placement_portal.repository;

import com.placement.placement_portal.entity.Question;
import org.springframework.data.jpa.repository.JpaRepository;

public interface QuestionRepository extends JpaRepository<Question, Long> {
}
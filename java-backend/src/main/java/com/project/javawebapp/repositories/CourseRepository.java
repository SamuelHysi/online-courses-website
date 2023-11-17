package com.project.javawebapp.repositories;

import com.project.javawebapp.models.Category;
import com.project.javawebapp.models.Course;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CourseRepository extends JpaRepository<Course, Long> {
    List<Course> findByCategory(Category category);
}
package com.project.javawebapp.repository;

import com.project.javawebapp.model.Category;
import com.project.javawebapp.model.Course;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CourseRepository extends JpaRepository<Course, Long> {
    List<Course> findByCategory(Category category);
}

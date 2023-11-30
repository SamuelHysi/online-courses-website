package com.project.javawebapp.services;

import com.project.javawebapp.dto.CategoryDTO;
import com.project.javawebapp.dto.CourseDTO;
import com.project.javawebapp.exceptions.CourseServiceException;

import java.io.IOException;
import java.util.List;
import java.util.Optional;

public interface ICourseService {
    CourseDTO getCourseById(Long courseId) throws CourseServiceException;

    List<CourseDTO> getAllCourses();

    CourseDTO createCourse(CourseDTO courseDTO) throws IOException, InterruptedException;

    CourseDTO updateCourse(Long courseId, CourseDTO updatedCourseDTO) throws CourseServiceException, IOException, InterruptedException;

    void deleteCourse(Long courseId);

    List<CourseDTO> searchCourses(String title, String categoryName);

    List<CategoryDTO> getAllCategories();
}
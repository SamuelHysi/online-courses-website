package com.project.javawebapp.services;

import com.project.javawebapp.dto.CourseDTO;
import com.project.javawebapp.dto.CourseFilterDTO;
import com.project.javawebapp.exceptions.CourseServiceException;

import java.util.List;

public interface ICourseService {
    CourseDTO getCourseById(Long courseId) throws CourseServiceException;

    List<CourseDTO> getAllCourses();

    List<CourseDTO> getCoursesByCategory(Long categoryId) throws CourseServiceException;

    CourseDTO createCourse(CourseDTO courseDTO);

    CourseDTO updateCourse(Long courseId, CourseDTO updatedCourseDTO) throws CourseServiceException;

    void deleteCourse(Long courseId);

    List<CourseFilterDTO> searchCourses(String title, String categoryName);
}
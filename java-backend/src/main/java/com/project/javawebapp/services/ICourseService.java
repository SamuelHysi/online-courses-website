package com.project.javawebapp.services;

import com.project.javawebapp.dto.CategoryDTO;
import com.project.javawebapp.dto.CourseDTO;
import com.project.javawebapp.exceptions.CourseNotFoundException;
import com.project.javawebapp.exceptions.CourseServiceException;

import java.util.List;

public interface ICourseService {
    CourseDTO getCourseById(Long courseId) throws CourseNotFoundException, CourseServiceException;

    List<CourseDTO> getAllCourses() throws CourseServiceException;

    CourseDTO createCourse(CourseDTO courseDTO) throws Exception;

    CourseDTO updateCourse(Long courseId, CourseDTO updatedCourseDTO) throws CourseServiceException;

    void deleteCourse(Long courseId) throws CourseServiceException;

    List<CourseDTO> searchCourses(String title, String categoryName) throws CourseServiceException;

    List<CategoryDTO> getAllCategories() throws CourseServiceException;
}
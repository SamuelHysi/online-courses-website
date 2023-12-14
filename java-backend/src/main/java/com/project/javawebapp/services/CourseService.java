package com.project.javawebapp.services;

import com.project.javawebapp.config.UserDetailsServiceImpl;
import com.project.javawebapp.dto.CategoryDTO;
import com.project.javawebapp.dto.CourseDTO;
import com.project.javawebapp.exceptions.CourseNotFoundException;
import com.project.javawebapp.exceptions.CourseServiceException;
import com.project.javawebapp.httpclient.IpService;
import com.project.javawebapp.mapper.CourseMapper;
import com.project.javawebapp.models.Category;
import com.project.javawebapp.models.Course;
import com.project.javawebapp.repositories.CategoryRepository;
import com.project.javawebapp.repositories.CourseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataAccessException;
import org.springframework.dao.EmptyResultDataAccessException;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class CourseService implements ICourseService {
    private final CourseRepository courseRepository;
    private final CategoryRepository categoryRepository;
    private final CourseMapper courseMapper;

    private final IpService ipService;
    private AuthenticationManager authenticationManager;
    private UserDetailsServiceImpl userDetailsService;

    @Autowired
    public CourseService(CourseRepository courseRepository, CategoryRepository categoryRepository, CourseMapper courseMapper, IpService ipService, AuthenticationManager authenticationManager, UserDetailsServiceImpl userDetailsService) {
        this.courseRepository = courseRepository;
        this.categoryRepository = categoryRepository;
        this.courseMapper = courseMapper;
        this.ipService = ipService;
        this.authenticationManager = authenticationManager;
        this.userDetailsService = userDetailsService;
    }

    @Override
    public CourseDTO getCourseById(Long courseId) throws CourseServiceException {
        try {
            Course course = courseRepository.findById(courseId)
                    .orElseThrow(() -> new CourseNotFoundException("Course not found with id: " + courseId));

            return courseMapper.courseToCourseDTO(course);
        } catch (Exception e) {
            throw new CourseServiceException("Error retrieving course", e);
        }
    }

    @Override
    public List<CourseDTO> getAllCourses() throws CourseServiceException {
        try {
            List<Course> courses = courseRepository.findAll();
            return courseMapper.courseListToCourseDTOList(courses);
        } catch (Exception e) {
            throw new CourseServiceException("Error retrieving courses", e);
        }
    }

    @Override
    public CourseDTO createCourse(CourseDTO courseDTO) throws CourseServiceException {
        try {
            Category category = categoryRepository.findByName(courseDTO.getCategory().getName()).orElse(null);
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            String loggedInUser = (authentication != null) ? authentication.getName() : null;

            if (category == null) {
                category = courseMapper.categoryDTOToCategory(courseDTO.getCategory());
                category = categoryRepository.save(category);
            }

            Course course = courseMapper.courseDTOToCourse(courseDTO);
            course.setCategory(category);

            String authorIpAddress = ipService.getAuthorIpAddress();
            course.setAuthorIpAddress(authorIpAddress);

            if (course.getCreatedAt() == null) {
                course.setCreatedAt(LocalDateTime.now());
                course.setUpdatedAt(LocalDateTime.now());
            }

            course.setAuthor(loggedInUser == null ? "Anonymous" : loggedInUser);

            Course savedCourse = courseRepository.save(course);

            return courseMapper.courseToCourseDTO(savedCourse);
        } catch (DataAccessException e) {
            throw new CourseServiceException("Database error occurred while creating the course", e);
        } catch (Exception e) {
            throw new CourseServiceException("Unexpected error occurred while creating the course", e);
        }
    }

    @Override
    public CourseDTO updateCourse(Long courseId, CourseDTO updatedCourseDTO) throws CourseServiceException {
        try {
            Course existingCourse = courseRepository.findById(courseId)
                    .orElseThrow(() -> new CourseNotFoundException("Course not found with id: " + courseId));

            existingCourse.setTitle(updatedCourseDTO.getTitle());
            existingCourse.setContent(updatedCourseDTO.getContent());
            existingCourse.setUpdatedAt(LocalDateTime.now());

            String authorIpAddress = ipService.getAuthorIpAddress();
            existingCourse.setAuthorIpAddress(authorIpAddress);

            if (updatedCourseDTO.getCategory() != null && updatedCourseDTO.getCategory().getName() != null) {
                Category category = getOrCreateCategory(updatedCourseDTO.getCategory().getName());
                existingCourse.setCategory(category);
            }

            courseRepository.save(existingCourse);
            return courseMapper.courseToCourseDTO(existingCourse);
        } catch (Exception ex) {
            throw new CourseServiceException("Failed to update course", ex);
        }
    }


    @Override
    public void deleteCourse(Long courseId) throws CourseServiceException {
        try {
            courseRepository.deleteById(courseId);
        } catch (EmptyResultDataAccessException e) {
            throw new CourseNotFoundException("Course not found with id: " + courseId);
        } catch (Exception ex) {
            throw new CourseServiceException("Error deleting course", ex);
        }
    }


    @Override
    public List<CourseDTO> searchCourses(String title, String categoryName) throws CourseServiceException {
        try {
            List<Course> courses = courseRepository.getCoursesByTitleAndCategory(title, categoryName);
            return courseMapper.courseListToCourseDTOList(courses);
        } catch (Exception e) {
            throw new CourseServiceException("Error searching courses", e);
        }
    }

    @Override
    public List<CategoryDTO> getAllCategories() throws CourseServiceException {
        try {
            List<Category> foundCategories = categoryRepository.findAll();
            return courseMapper.categoriesListToCategoryDTOList(foundCategories);
        } catch (Exception e) {
            throw new CourseServiceException("Error retrieving categories", e);
        }
    }

    private Category getOrCreateCategory(String categoryName) {
        return categoryRepository.findByName(categoryName)
                .orElseGet(() -> {
                    Category newCategory = new Category();
                    newCategory.setName(categoryName);
                    return categoryRepository.save(newCategory);
                });
    }
}
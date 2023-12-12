package com.project.javawebapp.services;

import com.project.javawebapp.config.UserDetailsServiceImpl;
import com.project.javawebapp.dto.CategoryDTO;
import com.project.javawebapp.dto.CourseDTO;
import com.project.javawebapp.exceptions.CourseServiceException;
import com.project.javawebapp.httpclient.IpService;
import com.project.javawebapp.mapper.CourseMapper;
import com.project.javawebapp.models.Category;
import com.project.javawebapp.models.Course;
import com.project.javawebapp.repositories.CategoryRepository;
import com.project.javawebapp.repositories.CourseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.io.IOException;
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
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new CourseServiceException("Course not found with id: " + courseId));

        return courseMapper.courseToCourseDTO(course);
    }

    @Override
    public List<CourseDTO> getAllCourses() {
        List<Course> courses = courseRepository.findAll();
        return courseMapper.courseListToCourseDTOList(courses);
    }

    @Override
    public CourseDTO createCourse(CourseDTO courseDTO) throws IOException, InterruptedException {
        Category category = categoryRepository.findByName(courseDTO.getCategory().getName()).orElse(null);
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String loggedInUser = authentication.getName();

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

        if (loggedInUser != null) {
            course.setAuthor(loggedInUser);
        } else {
            course.setAuthor("Anonymous");
        }

        Course savedCourse = courseRepository.save(course);

        return courseMapper.courseToCourseDTO(savedCourse);
    }

    @Override
    public CourseDTO updateCourse(Long courseId, CourseDTO updatedCourseDTO) throws CourseServiceException, IOException, InterruptedException {
        Course existingCourse = courseRepository.findById(courseId)
                .orElseThrow(() -> new CourseServiceException("Course not found with id: " + courseId));

        existingCourse.setTitle(updatedCourseDTO.getTitle());
        existingCourse.setContent(updatedCourseDTO.getContent());
        existingCourse.setUpdatedAt(LocalDateTime.now());

        String authorIpAddress = ipService.getAuthorIpAddress();
        existingCourse.setAuthorIpAddress(authorIpAddress);

        if (updatedCourseDTO.getCategory() != null && updatedCourseDTO.getCategory().getName() != null) {

            Category category = categoryRepository.findByName(updatedCourseDTO.getCategory().getName())
                    .orElseGet(() -> {
                        Category newCategory = new Category();
                        newCategory.setName(updatedCourseDTO.getCategory().getName());
                        return categoryRepository.save(newCategory);
                    });

            existingCourse.setCategory(category);
        }

        courseRepository.save(existingCourse);
        return courseMapper.courseToCourseDTO(existingCourse);
    }


    @Override
    public void deleteCourse(Long courseId) {
        courseRepository.deleteById(courseId);
    }

    @Override
    public List<CourseDTO> searchCourses(String title, String categoryName) {
        List<Course> courses = courseRepository.getCoursesByTitleAndCategory(title, categoryName);
        return courseMapper.courseListToCourseDTOList(courses);
    }

    @Override
    public List<CategoryDTO> getAllCategories() {
        List<Category> foundCategories = categoryRepository.findAll();
        return courseMapper.categoriesListToCategoryDTOList(foundCategories);
    }
}
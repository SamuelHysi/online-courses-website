package com.project.javawebapp.service;

import com.project.javawebapp.model.Course;
import com.project.javawebapp.repository.CourseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class CourseService {
    @Autowired
    private CourseRepository courseRepository;

    public Course createCourse(Course course) {
        if (course.getCategory() == null) {
            course.setCategory(null);
        }
        course.setDate(LocalDateTime.now());
        return courseRepository.save(course);
    }

    public List<Course> getAllCourses(){
        return courseRepository.findAll();
    }

    public Optional<Course> getCourseById(Long id){
        return courseRepository.findById(id);
    }

    public Course updateCourse(Long id, Course courseDetails) {
        Optional<Course> course = courseRepository.findById(id);

        if (course.isPresent()) {
            Course existingCourse = course.get();
            existingCourse.setTitle(courseDetails.getTitle());
            existingCourse.setContent(courseDetails.getContent());
            existingCourse.setCategory(courseDetails.getCategory());
            existingCourse.setDate(courseDetails.getDate());
            return courseRepository.save(existingCourse);
        }
        return null;
    }
    public void deleteAllCourses() {
        courseRepository.deleteAll();
    }

    public void deleteCourse(Long id) {
        courseRepository.deleteById(id);
    }
}

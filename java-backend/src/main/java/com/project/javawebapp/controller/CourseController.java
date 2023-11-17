package com.project.javawebapp.controller;

import com.project.javawebapp.dto.CourseDTO;
import com.project.javawebapp.dto.CourseFilterDTO;
import com.project.javawebapp.exception.CourseServiceException;
import com.project.javawebapp.model.Category;
import com.project.javawebapp.service.ICourseService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/courses")
public class CourseController {

    @Autowired
    private ICourseService courseService;

    @PostMapping
    public ResponseEntity<CourseDTO> createCourse(@RequestBody CourseDTO courseDTO) {
        CourseDTO createdCourse = courseService.createCourse(courseDTO);
        return new ResponseEntity<>(createdCourse, HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<List<CourseDTO>> getAllCourses() {
        List<CourseDTO> courses = courseService.getAllCourses();
        return new ResponseEntity<>(courses, HttpStatus.OK);
    }

    @GetMapping("/{courseId}")
    public ResponseEntity<CourseDTO> getCourseById(@PathVariable Long courseId) {
        try {
            CourseDTO courseDTO = courseService.getCourseById(courseId);
            return new ResponseEntity<>(courseDTO, HttpStatus.OK);
        } catch (CourseServiceException e) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }

    @PutMapping("/{courseId}")
    public ResponseEntity<CourseDTO> updateCourse(@PathVariable Long courseId, @RequestBody CourseDTO courseDTO) {
        try {
            CourseDTO updatedCourse = courseService.updateCourse(courseId, courseDTO);
            return new ResponseEntity<>(updatedCourse, HttpStatus.OK);
        } catch (CourseServiceException e) {
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        }
    }

    @DeleteMapping("/{courseId}")
    public ResponseEntity<Void> deleteCourse(@PathVariable Long courseId) {
        courseService.deleteCourse(courseId);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }

    @GetMapping("/search")
    public ResponseEntity<List<CourseFilterDTO>> searchCourses(
            @RequestParam(required = false) String title,
            @RequestParam(required = false) String categoryName
    ) {
        List<CourseFilterDTO> foundCourses = courseService.searchCourses(title, categoryName);

        if (foundCourses.isEmpty()) {
            return ResponseEntity.noContent().build();
        } else {
            return ResponseEntity.ok(foundCourses);
        }
    }
}
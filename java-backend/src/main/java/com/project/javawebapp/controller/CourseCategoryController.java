package com.project.javawebapp.controller;

import com.project.javawebapp.model.CourseCategory;
import com.project.javawebapp.service.CourseCategoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/categories")
public class CourseCategoryController {

    @Autowired
    private CourseCategoryService courseCategoryService;

    @PostMapping
    public CourseCategory createCategory(@RequestBody CourseCategory category) {
        return courseCategoryService.createCategory(category);
    }

    @GetMapping
    public List<CourseCategory> getAllCategories() {
        return courseCategoryService.getAllCategories();
    }

    @GetMapping("/{id}")
    public Optional<CourseCategory> getCategoryById(@PathVariable Long id) {
        return courseCategoryService.getCategoryById(id);
    }

    @PutMapping("/{id}")
    public CourseCategory updateCategory(@PathVariable Long id, @RequestBody CourseCategory categoryDetails) {
        return courseCategoryService.updateCategory(id, categoryDetails);
    }

    @DeleteMapping
    public String deleteAllCategories() {
        courseCategoryService.deleteAllCategories();
        return "All categories have been deleted successfully.";
    }

    @DeleteMapping("/{id}")
    public void deleteCategory(@PathVariable Long id) {
        courseCategoryService.deleteCategoryById(id);
    }
}

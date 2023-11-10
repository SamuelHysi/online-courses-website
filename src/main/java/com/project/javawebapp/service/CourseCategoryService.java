package com.project.javawebapp.service;

import com.project.javawebapp.model.CourseCategory;
import com.project.javawebapp.repository.CourseCategoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CourseCategoryService {
    @Autowired
    private CourseCategoryRepository courseCategoryRepository;

    public CourseCategory createCategory(CourseCategory category) {
        return courseCategoryRepository.save(category);
    }
    public List<CourseCategory> getAllCategories() {
        return courseCategoryRepository.findAll();
    }

    public Optional<CourseCategory> getCategoryById(Long id) {
        return courseCategoryRepository.findById(id);
    }

    public CourseCategory updateCategory(Long categoryId, CourseCategory courseCategoryDetails) {
        Optional<CourseCategory> existingCategoryOptional = courseCategoryRepository.findById(categoryId);

        if (existingCategoryOptional.isPresent()) {
            CourseCategory existingCategory = existingCategoryOptional.get();
            existingCategory.setName(courseCategoryDetails.getName());
            return courseCategoryRepository.save(existingCategory);
        }
        return null;
    }
    public void deleteAllCategories() {
        courseCategoryRepository.deleteAll();
    }

    public void deleteCategoryById(Long id) {
        courseCategoryRepository.deleteById(id);
    }
}

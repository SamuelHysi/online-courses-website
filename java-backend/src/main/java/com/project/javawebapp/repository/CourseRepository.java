package com.project.javawebapp.repository;

import com.project.javawebapp.dto.CourseDTO;
import com.project.javawebapp.model.Category;
import com.project.javawebapp.model.Course;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface CourseRepository extends JpaRepository<Course, Long> {
    List<Course> findByCategory(Category category);

    @Query("SELECT c FROM Course c JOIN c.category cat WHERE LOWER(c.title) " +
            "LIKE LOWER(CONCAT('%', :title, '%')) AND LOWER(cat.name) " +
            "LIKE LOWER(CONCAT('%', :categoryName, '%'))")
    List<Course> getCoursesByTitleAndCategory(@Param("title") String title,
                                               @Param("categoryName") String categoryName);

}

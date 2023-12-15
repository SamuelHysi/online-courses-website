package com.project.javawebapp.mapper;

import com.project.javawebapp.dto.CategoryDTO;
import com.project.javawebapp.dto.CourseDTO;
import com.project.javawebapp.models.Category;
import com.project.javawebapp.models.Course;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.util.List;

@Mapper(componentModel = "spring")
public interface CourseMapper {
    @Mapping(source = "name", target = "name")
    Category categoryDTOToCategory(CategoryDTO categoryDTO);

    CourseDTO courseToCourseDTO(Course course);

    Course courseDTOToCourse(CourseDTO courseDTO);

    List<CourseDTO> courseListToCourseDTOList(List<Course> courses);

    List<CategoryDTO> categoriesListToCategoryDTOList(List<Category> categories);

}

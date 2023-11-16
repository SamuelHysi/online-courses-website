package com.project.javawebapp;

import com.project.javawebapp.seeder.CategoryPopulatorService;
import com.project.javawebapp.seeder.CoursePopulatorService;
import com.project.javawebapp.seeder.RolePopulatorService;
import com.project.javawebapp.seeder.UserPopulatorService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class JavaWebAppApplication implements CommandLineRunner {

    private final RolePopulatorService rolePopulatorService;
    private final UserPopulatorService userPopulatorService;
    private final CategoryPopulatorService courseCategoryPopulatorService;
    private final CoursePopulatorService coursePopulatorService;

    public JavaWebAppApplication(RolePopulatorService rolePopulatorService, UserPopulatorService userPopulatorService, CategoryPopulatorService courseCategoryPopulatorService, CoursePopulatorService coursePopulatorService) {
        this.rolePopulatorService = rolePopulatorService;
        this.userPopulatorService = userPopulatorService;
        this.courseCategoryPopulatorService = courseCategoryPopulatorService;
        this.coursePopulatorService = coursePopulatorService;
    }

    public static void main(String[] args) {
        SpringApplication.run(JavaWebAppApplication.class, args);
    }

    @Override
    public void run(String... args) {
        rolePopulatorService.populateRoles();
        userPopulatorService.populateUsers();
        courseCategoryPopulatorService.populateRoles();
        coursePopulatorService.populateUsers();
    }

}

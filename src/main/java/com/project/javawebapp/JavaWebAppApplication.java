package com.project.javawebapp;

import com.project.javawebapp.service.CourseCategoryPopulatorService;
import com.project.javawebapp.service.CoursePopulatorService;
import com.project.javawebapp.service.RolePopulatorService;
import com.project.javawebapp.service.UserPopulatorService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class JavaWebAppApplication implements CommandLineRunner {

    private final RolePopulatorService rolePopulatorService;
    private final UserPopulatorService userPopulatorService;
    private final CourseCategoryPopulatorService courseCategoryPopulatorService;
    private final CoursePopulatorService coursePopulatorService;


    public JavaWebAppApplication(RolePopulatorService rolePopulatorService,UserPopulatorService userPopulatorService,CourseCategoryPopulatorService courseCategoryPopulatorService,CoursePopulatorService coursePopulatorService) {
        this.rolePopulatorService = rolePopulatorService;
        this.userPopulatorService = userPopulatorService;
        this.courseCategoryPopulatorService=courseCategoryPopulatorService;
        this.coursePopulatorService=coursePopulatorService;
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

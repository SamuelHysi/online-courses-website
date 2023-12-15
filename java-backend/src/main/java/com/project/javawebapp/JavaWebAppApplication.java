package com.project.javawebapp;

import com.project.javawebapp.seeder.RolePopulatorService;
import com.project.javawebapp.seeder.UserPopulatorService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class JavaWebAppApplication implements CommandLineRunner {

    private final UserPopulatorService userPopulatorService;
    private final RolePopulatorService rolePopulatorService;

    public JavaWebAppApplication(UserPopulatorService userPopulatorService, RolePopulatorService rolePopulatorService) {
        this.userPopulatorService = userPopulatorService;
        this.rolePopulatorService = rolePopulatorService;
    }

    public static void main(String[] args) {
        SpringApplication.run(JavaWebAppApplication.class, args);
    }

    @Override
    public void run(String... args) {
        rolePopulatorService.populateRoles();
        userPopulatorService.populateUsers();
    }
}

package com.project.javawebapp.service;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

@Service
public class CourseCategoryPopulatorService {
    @PersistenceContext
    private EntityManager entityManager;

    @Transactional
    public void populateRoles() {
        entityManager.createNativeQuery("INSERT INTO course_category (name) VALUES ('Technology and Programming')").executeUpdate();
        entityManager.createNativeQuery("INSERT INTO course_category (name) VALUES ('Business ')").executeUpdate();
        entityManager.createNativeQuery("INSERT INTO course_category (name) VALUES ('Language Learning ')").executeUpdate();
    }
}

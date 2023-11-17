package com.project.javawebapp.seeder;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

@Service
public class CategoryPopulatorService {
    @PersistenceContext
    private EntityManager entityManager;

    @Transactional
    public void populateRoles() {
        entityManager.createNativeQuery("INSERT INTO Categories (name) VALUES ('Technology and Programming')").executeUpdate();
        entityManager.createNativeQuery("INSERT INTO Categories (name) VALUES ('Business ')").executeUpdate();
        entityManager.createNativeQuery("INSERT INTO Categories (name) VALUES ('Language Learning ')").executeUpdate();
    }
}

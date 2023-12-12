package com.project.javawebapp.seeder;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

@Service
public class RolePopulatorService {
    @PersistenceContext
    private EntityManager entityManager;

    @Transactional
    public void populateRoles() {

        boolean adminExists = entityManager.createNativeQuery("SELECT COUNT(*) FROM Role WHERE name = 'ADMIN'")
                .getSingleResult().equals(1L);

        boolean userExists = entityManager.createNativeQuery("SELECT COUNT(*) FROM Role WHERE name = 'USER'")
                .getSingleResult().equals(1L);

        if (!adminExists) {
            entityManager.createNativeQuery("INSERT INTO role (name) VALUES ('ADMIN')").executeUpdate();
        }

        if (!userExists) {
            entityManager.createNativeQuery("INSERT INTO role (name) VALUES ('USER')").executeUpdate();
        }
    }
}
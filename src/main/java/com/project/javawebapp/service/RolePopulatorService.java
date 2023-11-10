package com.project.javawebapp.service;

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
        entityManager.createNativeQuery("INSERT INTO role (name) VALUES ('ADMIN')").executeUpdate();
        entityManager.createNativeQuery("INSERT INTO role (name) VALUES ('USER')").executeUpdate();
    }
}
